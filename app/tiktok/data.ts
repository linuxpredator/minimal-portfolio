export interface TikTokProfile {
    Nickname: string;
    Username: string;
    Country: string;
    Language: string;
    About: string;
    "User ID": string;
    SecUID: string;
    "Bio Link": string;
    "Account Created": string;
    "Nickname Last Modified": string;
    "Username Last Modified": string;
    "Avatar URL": string;
}

export interface TikTokStats {
    Followers: string;
    Following: string;
    Hearts: string;
    Videos: string;
    Friends: string;
}

export interface TikTokData {
    profile: TikTokProfile;
    stats: TikTokStats;
}

export const mockTikTokData: TikTokData = {
    profile: {
        Nickname: "TikTok",
        Username: "@tiktok",
        Country: "United States",
        Language: "english",
        About: "One TikTok can make a big impact",
        "User ID": "107955",
        SecUID: "MS4wLjABAAAAv7iSuuXDJGDvJkmH_vz1qkDZYo1apxgzaxdBSeIuPiM",
        "Bio Link": "linktr.ee/tiktok",
        "Account Created": "2015-02-28 17: 22: 29",
        "Nickname Last Modified": "2021-12-03 19: 26: 40",
        "Username Last Modified": "N/A",
        "Avatar URL": "https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/05030799653e6d6d45dd646666eb9942~c5_1080x1080.jpeg?lk3s=a5d48078&x-expires=1737000000&x-signature=k2%2F%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B%2B",
    },
    stats: {
        Followers: "90,591,385",
        Following: "6",
        Hearts: "422,350,756",
        Videos: "1,230",
        Friends: "1",
    },
};

export async function fetchTikTokData(username: string): Promise<TikTokData> {
    const cleanUsername = username.replace(/^@/, '');
    const response = await fetch(`/api/tiktok?username=${cleanUsername}`);

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to fetch data");
    }

    return response.json();
}
