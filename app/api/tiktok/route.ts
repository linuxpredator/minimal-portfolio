import { NextResponse } from 'next/server';
import { TikTokData } from '@/app/tiktok/data';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const username = searchParams.get('username');

    if (!username) {
        return NextResponse.json({ error: 'Username is required' }, { status: 400 });
    }

    const cleanUsername = username.replace(/^@/, '');

    try {
        // Attempt to fetch from a public hidden API or scrape
        // Note: This is an unstable method as TikTok changes endpoints frequently.
        // We try to access the specialized 'embed' endpoint which is often more open.
        const response = await fetch(`https://www.tiktok.com/@${cleanUsername}?lang=en`, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.5',
            }
        });

        if (!response.ok) {
            if (response.status === 404) throw new Error('User not found');
            throw new Error('Failed to fetch from TikTok');
        }

        const html = await response.text();

        // Naive parsing of the HTML to find the SMT (Signaling Message Token) or SIGI_STATE
        // This is where TikTok stores the initial state data in JSON format
        const sigiStateMatch = html.match(/<script id="SIGI_STATE" type="application\/json">(.*?)<\/script>/);
        const universalDataMatch = html.match(/<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__" type="application\/json">(.*?)<\/script>/);

        let userData = null;

        if (sigiStateMatch && sigiStateMatch[1]) {
            const json = JSON.parse(sigiStateMatch[1]);
            const userModule = json.UserModule?.users?.[cleanUsername] || Object.values(json.UserModule?.users || {})[0];
            const statsModule = json.UserModule?.stats?.[cleanUsername] || Object.values(json.UserModule?.stats || {})[0];
            userData = { user: userModule, stats: statsModule };
        } else if (universalDataMatch && universalDataMatch[1]) {
            const json = JSON.parse(universalDataMatch[1]);
            const defaultScope = json["__DEFAULT_SCOPE__"];
            const userDetail = defaultScope?.["webapp.user-detail"];
            userData = { user: userDetail?.userInfo?.user, stats: userDetail?.userInfo?.stats };
        }

        if (!userData || !userData.user) {
            // Fallback to error if scraping fails (common due to captcha)
            // In a real production app, you would use a service like ZenRows or ScraperAPI here.
            console.error("Scraping failed: Layout changed or blocked");
            throw new Error("TikTok Security Blocked Request. Try again or use an API Key.");
        }

        const { user, stats } = userData;

        // Map to our interface
        const languageToCountry: Record<string, string> = {
            'id': 'ID', // Indonesia
            'ms': 'MY', // Malaysia
            'my': 'MY',
            'th': 'TH', // Thailand
            'vi': 'VN', // Vietnam
            'ph': 'PH', // Philippines
            'sg': 'SG', // Singapore
            'jp': 'JP', // Japan
            'ja': 'JP',
            'kr': 'KR', // Korea
            'ko': 'KR',
            'ru': 'RU', // Russia
            'ua': 'UA', // Ukraine
            'kz': 'KZ', // Kazakhstan
            'tr': 'TR', // Turkey
            'br': 'BR', // Brazil
            'pt': 'PT', // Portugal
            'mx': 'MX', // Mexico
            'es': 'ES', // Spain
            'fr': 'FR', // France
            'de': 'DE', // Germany
            'it': 'IT', // Italy
        };

        let region = user.region;
        if (!region && user.language) {
            region = languageToCountry[user.language.toLowerCase()] || "Unknown";
        }

        const mappedData: TikTokData = {
            profile: {
                Nickname: user.nickname,
                Username: `@${user.uniqueId}`,
                Country: region || "Unknown",
                Language: user.language || "en",
                About: user.signature,
                "User ID": user.id,
                SecUID: user.secUid,
                "Bio Link": user.bioLink?.link || "",
                "Account Created": new Date(user.createTime * 1000).toLocaleString(), // Approx
                "Nickname Last Modified": "Hidden",
                "Username Last Modified": "Hidden",
                "Avatar URL": user.avatarLarger,
            },
            stats: {
                Followers: stats.followerCount.toLocaleString(),
                Following: stats.followingCount.toLocaleString(),
                Hearts: stats.heartCount.toLocaleString(),
                Videos: stats.videoCount.toLocaleString(),
                Friends: stats.friendCount.toLocaleString(),
            }
        };

        return NextResponse.json(mappedData);

    } catch (error: any) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch user data' },
            { status: 500 }
        );
    }
}
