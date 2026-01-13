"use client";

import { useState } from "react";
import { SearchBar } from "./SearchBar";
import { fetchTikTokData, TikTokData } from "../tiktok/data";
import { User, Users, Heart, Video, Info, Calendar, Link as LinkIcon, AlertCircle, Search } from "lucide-react";
import Link from "next/link";

// Helper to convert country code to flag emoji
const getCountryFlag = (countryCode: string) => {
    if (!countryCode || countryCode === "Unknown") return "🏳️";
    return countryCode
        .toUpperCase()
        .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));
};

// Helper to get full country name
const nr = new Intl.DisplayNames(['en'], { type: 'region' });
const getCountryName = (countryCode: string) => {
    if (!countryCode || countryCode === "Unknown") return "Unknown Region";
    try {
        return nr.of(countryCode.toUpperCase()) || countryCode;
    } catch {
        return countryCode;
    }
};

export function TikTokOSINT() {
    const [data, setData] = useState<TikTokData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = async (username: string) => {
        setIsLoading(true);
        setError("");
        setHasSearched(true);

        try {
            // Small artificial delay to show loading state
            const result = await fetchTikTokData(username);
            setData(result);
        } catch (err) {
            setError("Failed to fetch user data. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleDownloadAvatar = async () => {
        if (!data?.profile["Avatar URL"]) return;

        try {
            const response = await fetch(data.profile["Avatar URL"]);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${data.profile.Nickname || 'avatar'}.jpg`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (e) {
            window.open(data.profile["Avatar URL"], '_blank');
        }
    };

    return (
        <div className="w-[min(90%,_450px)] flex flex-col gap-[clamp(1.25rem,4vw,1.5rem)] my-auto">

            {/* Search Section */}
            <div className="w-full sticky top-4 z-20">
                <SearchBar onSearch={handleSearch} isLoading={isLoading} />
            </div>

            {/* Error Message */}
            {error && (
                <div className="flex items-center gap-2 p-3 text-[#ff4b4b] bg-red-50 border-2 border-[#ff4b4b] rounded-2xl text-sm justify-center font-bold animate-in fade-in slide-in-from-top-2">
                    <AlertCircle className="w-5 h-5" />
                    <span>{error}</span>
                </div>
            )}

            {/* Results Container */}
            {data && !isLoading && (
                <div className="flex flex-col gap-[clamp(1.25rem,4vw,1.5rem)] animate-in fade-in slide-in-from-bottom-8 duration-500">

                    {/* Profile Header Card */}
                    <div className="bg-white border-2 border-[#e5e5e5] rounded-[2rem] p-[clamp(1.25rem,4vw,1.5rem)] shadow-none relative overflow-hidden">

                        {/* Top Section: Avatar & Info */}
                        <div className="flex flex-row items-center gap-[clamp(0.75rem,3vw,1rem)]">
                            <div className="relative shrink-0">
                                <div className="w-[clamp(60px,18vw,80px)] h-[clamp(60px,18vw,80px)] min-w-[60px] min-h-[60px] rounded-full border-2 border-[#e5e5e5] p-1 bg-white overflow-hidden">
                                    {data.profile["Avatar URL"] && !data.profile["Avatar URL"].includes("example") ? (
                                        <img src={data.profile["Avatar URL"]} alt="Avatar" className="w-full h-full object-cover rounded-full" />
                                    ) : (
                                        <User className="w-full h-full p-3 text-slate-300" />
                                    )}
                                </div>
                            </div>

                            <div className="flex-1 min-w-0 space-y-0.5">
                                <h2 className="text-[clamp(1.125rem,5vw,1.5rem)] font-extrabold text-[#4b4b4b] truncate pr-2 leading-tight">{data.profile.Nickname}</h2>
                                <p className="text-[#afafaf] text-[clamp(0.75rem,3vw,0.875rem)] font-bold truncate">@{data.profile.Username.replace('@', '')}</p>

                                <div className="flex items-center gap-2 pt-1 text-[clamp(0.7rem,2.5vw,0.875rem)] text-[#777]">
                                    <div className="flex items-center gap-1 font-bold">
                                        <span className="text-lg">{getCountryFlag(data.profile.Country)}</span>
                                        <span>{getCountryName(data.profile.Country)}</span>
                                    </div>
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#e5e5e5]"></div>
                                    <span className="font-bold text-[#afafaf]">{data.profile.Language}</span>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-2 gap-[clamp(0.5rem,2vw,0.75rem)] mt-5">
                            <button
                                onClick={handleDownloadAvatar}
                                className="flex items-center justify-center gap-2 py-[clamp(0.6rem,2vw,0.75rem)] px-3 bg-[#58cc02] text-white border-b-4 border-[#58a700] active:border-b-0 active:translate-y-1 rounded-2xl font-extrabold uppercase tracking-wide text-xs transition-all"
                            >
                                <span>Get Avatar</span>
                            </button>
                            <button className="flex items-center justify-center gap-2 py-[clamp(0.6rem,2vw,0.75rem)] px-3 bg-[#ff9600] text-white border-b-4 border-[#cc7800] active:border-b-0 active:translate-y-1 rounded-2xl font-extrabold uppercase tracking-wide text-xs transition-all">
                                <span>Stories</span>
                            </button>
                        </div>

                        {/* Bio Box */}
                        {data.profile.About && (
                            <div className="mt-4 p-4 bg-[#f7f7f7] rounded-2xl border-2 border-[#e5e5e5]">
                                <p className="text-xs sm:text-sm text-[#777] font-semibold leading-relaxed line-clamp-3">{data.profile.About}</p>
                            </div>
                        )}

                        {/* View Profile Link */}
                        <div className="mt-4 pt-3 border-t-2 border-[#e5e5e5]">
                            <Link
                                href={`https://www.tiktok.com/${data.profile.Username}`}
                                target="_blank"
                                className="flex items-center justify-center gap-1.5 text-[#1cb0f6] hover:text-[#1899d6] text-sm font-extrabold transition-colors uppercase tracking-widest"
                            >
                                <span>VIEW PROFILE</span>
                            </Link>
                        </div>
                    </div>

                    {/* Stats Section */}
                    <div>
                        <h3 className="text-[10px] sm:text-xs font-extrabold text-[#afafaf] uppercase mb-3 pl-2 tracking-widest">Statistics</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <StatBox label="Followers" value={data.stats.Followers} href={`https://www.tiktok.com/${data.profile.Username}`} icon={<Users className="w-4 h-4" />} color="text-[#FF4B4B]" />
                            <StatBox label="Following" value={data.stats.Following} href={`https://www.tiktok.com/${data.profile.Username}/following`} icon={<User className="w-4 h-4" />} color="text-[#1CB0F6]" />
                            <StatBox label="Hearts" value={data.stats.Hearts} href={`https://www.tiktok.com/${data.profile.Username}`} icon={<Heart className="w-4 h-4" />} color="text-[#FF9600]" />
                            <StatBox label="Videos" value={data.stats.Videos} href={`https://www.tiktok.com/${data.profile.Username}`} icon={<Video className="w-4 h-4" />} color="text-[#CE82FF]" />
                        </div>
                    </div>

                    {/* Details Section */}
                    <div className="space-y-3">
                        <h3 className="text-[10px] sm:text-xs font-extrabold text-[#afafaf] uppercase mb-2 pl-2 tracking-widest">Details</h3>

                        <div className="bg-white border-2 border-[#e5e5e5] rounded-[2rem] p-[clamp(1rem,4vw,1.25rem)] space-y-3">
                            <DetailItem label="User ID" value={data.profile["User ID"]} icon={<User className="w-4 h-4 text-[#ce82ff]" />} />
                            <div className="h-0.5 bg-[#e5e5e5] rounded-full"></div>
                            <DetailItem label="Private" value="-" icon={<AlertCircle className="w-4 h-4 text-[#ff4b4b]" />} />
                            <div className="h-0.5 bg-[#e5e5e5] rounded-full"></div>
                            <DetailItem label="Created" value={data.profile["Account Created"]} icon={<Calendar className="w-4 h-4 text-[#58cc02]" />} />
                            <div className="h-0.5 bg-[#e5e5e5] rounded-full"></div>
                            <DetailItem label="Edited" value="Unknown" icon={<Calendar className="w-4 h-4 text-[#ff9600]" />} />
                        </div>

                        <Link
                            href={`https://www.tiktok.com/${data.profile.Username}/following`}
                            target="_blank"
                            className="block w-full py-4 mt-2 bg-white text-[#afafaf] hover:text-[#4b4b4b] text-center text-xs font-extrabold uppercase rounded-2xl border-2 border-[#e5e5e5] border-b-4 active:border-b-2 active:translate-y-1 transition-all"
                        >
                            Show Following
                        </Link>
                    </div>

                </div>
            )}

            {/* Empty State / Footer */}
            {!hasSearched && (
                <div className="flex flex-col items-center justify-center py-20 text-[#afafaf]">
                    <div className="w-[clamp(60px,18vw,80px)] h-[clamp(60px,18vw,80px)] rounded-3xl bg-[#f7f7f7] border-2 border-[#e5e5e5] flex items-center justify-center mb-4">
                        <Search className="w-8 h-8 opacity-40" />
                    </div>
                    <p className="text-[clamp(1rem,4vw,1.125rem)] font-extrabold">Search User</p>
                </div>
            )}
        </div>
    );
}

function StatBox({ label, value, icon, href, color }: { label: string; value: string; icon?: React.ReactNode; href?: string; color?: string }) {
    const Content = () => (
        <div className="bg-white border-2 border-[#e5e5e5] border-b-4 active:border-b-2 active:translate-y-1 p-3 rounded-2xl flex flex-col items-center justify-center h-[clamp(88px,24vw,100px)] hover:bg-[#f7f7f7] transition-all relative overflow-hidden group">
            <div className={`text-[clamp(1.25rem,5vw,1.5rem)] font-extrabold ${color || 'text-[#4b4b4b]'} group-hover:scale-110 transition-transform duration-200`}>{value}</div>
            <div className="flex items-center gap-1.5 mt-2 text-[#afafaf] text-[clamp(0.6rem,2.5vw,0.6875rem)] font-extrabold uppercase tracking-widest">
                {icon}
                <span>{label}</span>
            </div>
        </div>
    );

    if (href) {
        return <Link href={href} target="_blank" className="block w-full">{Content()}</Link>;
    }
    return Content();
}

function DetailItem({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
    return (
        <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5 text-[#777] font-bold">
                {icon}
                <span className="text-[clamp(0.7rem,2.5vw,0.75rem)]">{label}</span>
            </div>
            <div className="font-bold text-[#4b4b4b] rounded-lg bg-[#f7f7f7] px-2 py-1 truncate max-w-[160px] text-[clamp(0.75rem,3vw,0.875rem)]" title={value}>{value}</div>
        </div>
    )
}
