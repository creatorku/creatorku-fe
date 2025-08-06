export interface YoutubeData {
	obtained_at: string;
	views_count: number;
	subscribers_count: number;
	videos_count: number;
	channel_name: string;
	channel_id: string;
	channel_custom_url: string;
	channel_thumbnail: string;
	channel_description: string;
	genders: Array<Array<string | number>>;
	ages: Array<Array<string | number>>;
	countries: Array<Array<string | number>>;
	cities: Array<Array<string | number>>;
}

export interface InstagramData {
	obtained_at: string;
	name: string;
	username: string;
	followers_count: number;
	follows_count: number;
	media_count: number;
}

export interface SocialConnected {
	youtube: {
		connected: boolean;
		account: YoutubeData | null;
	};
	instagram: {
		connected: boolean;
		account: unknown;
	};
}

export interface YoutubeConnectBody {
	authorization_code: string;
	redirect_uri: string;
}

export interface InstagramConnectBody {
	instagram_business_account_id: string;
	access_token: string;
	refresh_token: string;
	expires_in: number;
	obtained_at: number;
}
