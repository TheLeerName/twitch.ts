import * as Main from "../../..";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes scope `channel:manage:guest_star`. It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** The ID of the broadcaster you want to update Guest Star settings for. Must match `user_id` in access token. */
	broadcaster_id: string;
}

export interface RequestBody {
	/** Flag determining if [Guest Star moderators](https://help.twitch.tv/s/article/stream-together#settings:~:text=Stream%20Together%20mods%20can%20take%20actions%20like%20inviting%20guests%2C%20reporting%20guests%2C%20removing%20guests%2C%20muting%20guests%2C%20and%20turning%20off%20guests%20video.) have access to control whether a guest is live once assigned to a slot. */
	is_moderator_send_live_enabled?: boolean;
	/** **Integer**. Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6. */
	slot_count?: number;
	/** Flag determining if Browser Sources subscribed to sessions on this channel should output audio */
	is_browser_source_audio_enabled?: boolean;
	/**
	 * This setting determines how the guests within a session should be laid out within the browser source. Layouts other than the ones listed here are reported as "TILED". Can be one of the following values:
	 * Value|Description
	 * -|-
	 * `TILED`|All live guests are tiled within the browser source with the same size.
	 * `SCREENSHARE`|All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.
	 */
	group_layout?: "TILED" | "SCREENSHARE";
	/** Flag determining if Guest Star should regenerate the auth token associated with the channel’s browser sources. Providing a true value for this will immediately invalidate all browser sources previously configured in your streaming software. */
	regenerate_browser_sources?: boolean;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters & RequestBody;

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "guest_star/channel_settings",
		method: "PATCH",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
			"content-type": "application/json",
		},
		params: {
			broadcaster_id: params.broadcaster_id,
		},
		data: JSON.stringify({
			is_moderator_send_live_enabled: params.is_moderator_send_live_enabled,
			slot_count: params.slot_count,
			is_browser_source_audio_enabled: params.is_browser_source_audio_enabled,
			group_layout: params.group_layout,
			regenerate_browser_sources: params.regenerate_browser_sources,
		}),
		...params.config,
	};
}

/**
 * ## [Update Channel Guest Star Settings](https://dev.twitch.tv/docs/api/reference/#update-channel-guest-star-settings)
 * Mutates the channel settings for configuration of the Guest Star feature for a particular host.

 * ### Response Codes
 * Code|Meaning
 * -|-
 * 204 No Content|Successfully updated channel settings
 * 400 Bad Request|Missing `broadcaster_id` 
 * ㅤ|Invalid `slot_count` 
 * ㅤ|Invalid `group_layout`
 * ㅤ|The body includes no setting to update, and `regenerate_browser_sources` isn't **true**
 * 401 Unauthorized|The ID in `broadcaster_id` must match the user ID in the user access token.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<{}, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}