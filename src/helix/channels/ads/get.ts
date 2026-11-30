import * as Main from "../../..";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) or [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) that includes scope `channel:read:ads`. It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** Provided `broadcaster_id` must match the `user_id` in the auth token. */
	broadcaster_id: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	/** A list that contains information related to the channel’s ad schedule. */
	data: [Schedule];
}

export interface Schedule {
	/** **Integer**. The number of snoozes available for the broadcaster. */
	snooze_count: number;
	/** **Integer**. The time when the broadcaster will gain an additional snooze, as a Unix timestamp in seconds. Is 0 if the broadcaster already has the maximum number of snoozes. */
	snooze_refresh_at: number;
	/** **Integer**. The time of the broadcaster's next scheduled ad, as a Unix timestamp in seconds. Is 0 if the channel has no ad scheduled or is not live. */
	next_ad_at: number;
	/** **Integer**. The length in seconds of the scheduled upcoming ad break. */
	duration: number;
	/** **Integer**. The time of the broadcaster's last ad-break, as a Unix timestamp in seconds. Is 0 if the channel has not run an ad or is not live. */
	last_ad_at: number;
	/** **Integer**. The amount of pre-roll free time remaining for the channel in seconds. Returns 0 if they are currently not pre-roll free. */
	preroll_free_time: number;
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "channels/ads",
		method: "GET",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			broadcaster_id: params.broadcaster_id,
		},
		...params.config,
	};
}

/**
 * ## [Get Ad Schedule](https://dev.twitch.tv/docs/api/reference/#get-ad-schedule)
 * Returns ad schedule related information, including snooze, when the last ad was run, when the next ad is scheduled, and if the channel is currently in pre-roll free time.

 * **NOTE:** After an ad starts, a new ad cannot be run until the cooldown period ends. The cooldown is 8 minutes by default and is never shorter than the ad.

 * ### Response Codes
 * Code|Description
 * -|-
 * 200 OK|Returns the ad schedule information for the channel.
 * 400 Bad Request|The broadcaster ID is not valid.
 * 401 Unauthorized|The ID in `broadcaster_id` must match the user ID in the user access token.
 * ㅤ|The Authorization header is required and must contain a user access token or an app access token.
 * ㅤ|The user access token must include the **channel:read:ads** scope.
 * ㅤ|If you use an app access token, the user in `broadcaster_id` must have authorized your app with the **channel:read:ads** scope.
 * ㅤ|The access token is not valid.
 * ㅤ|The client ID specified in the Client-Id header does not match the client ID specified in the access token.
 * 404 Not Found|The ID in `broadcaster_id` was not found.
 * 500 Internal Server Error|An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}