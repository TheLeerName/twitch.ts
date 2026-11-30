import * as Main from "../../..";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes scopes `channel:read:guest_star,` `channel:manage:guest_star,` `moderator:read:guest_star` or `moderator:manage:guest_star`. It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** The ID of the broadcaster you want to get guest star settings for. */
	broadcaster_id: string;
	/** The ID of the broadcaster or a user that has permission to moderate the broadcaster’s chat room. This ID must match the user ID in the user access token. */
	moderator_id: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	data: [ChannelSettings];
}

export interface ChannelSettings {
	/** Flag determining if [Guest Star moderators](https://help.twitch.tv/s/article/stream-together#settings:~:text=Stream%20Together%20mods%20can%20take%20actions%20like%20inviting%20guests%2C%20reporting%20guests%2C%20removing%20guests%2C%20muting%20guests%2C%20and%20turning%20off%20guests%20video.) can make a guest live once the guest is assigned to a slot. */
	is_moderator_send_live_enabled: boolean;
	/** **Integer**. Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6. */
	slot_count: number;
	/** Flag determining if Browser Sources subscribed to sessions on this channel should output audio */
	is_browser_source_audio_enabled: boolean;
	/**
	 * This setting determines how the guests within a session should be laid out within the browser source. Layouts other than the ones listed here are reported as "TILED". Can be one of the following values:
	 * Value|Description
	 * `TILED`|All live guests are tiled within the browser source with the same size.
	 * `SCREENSHARE`|All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.
	 */
	group_layout: "TILED" | "SCREENSHARE_LAYOUT";
	/** View only token to generate browser source URLs. Is **null** if the user in `moderator_id` isn't the broadcaster. */
	browser_source_token?: string;
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "guest_star/channel_settings",
		method: "GET",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			broadcaster_id: params.broadcaster_id,
			moderator_id: params.moderator_id,
		},
		...params.config,
	};
}

/**
 * ## [Get Channel Guest Star Settings](https://dev.twitch.tv/docs/api/reference/#get-channel-guest-star-settings)
 * Gets the channel settings for configuration of the Guest Star feature for a particular host.

 * ### Response Codes
 * Code|Meaning
 * -|-
 * 200 OK|Successfully retrieved the Guest Star settings.
 * 400 Bad Request|Missing `broadcaster_id`
 * ㅤ|Missing `moderator_id`
 * 401 Unauthorized|The ID in `moderator_id` must match the user ID in the user access token.
 * ㅤ|The user access token must include the **channel:read:guest_star** or **channel:manage:guest_star** scope if `moderator_id` matches `broadcaster_id`, or the **moderator:read:guest_star** or **moderator:manage:guest_star** scope if it doesn't.
 * 403 Forbidden|Insufficient authorization for viewing channel's Guest Star settings
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}