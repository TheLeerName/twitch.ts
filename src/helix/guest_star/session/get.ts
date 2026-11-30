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
	/** ID for the user hosting the Guest Star session. */
	broadcaster_id: string;
	/** The ID of the broadcaster or a user that has permission to moderate the broadcaster’s chat room. This ID must match the user ID in the user access token. */
	moderator_id: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	/** Summary of the session details */
	data: Session[];
}

export interface Session {
	/** ID uniquely representing the Guest Star session. */
	id: string;
	/** List of guests currently interacting with the Guest Star session. */
	guests: Guest[];
}

export interface Guest {
	/**
	 * ID representing this guest’s slot assignment. 
	 * - Host is always in slot "0" 
	 * - Guests are assigned the following consecutive IDs (e.g, "1", "2", "3", etc) 
	 * - Screen Share is represented as a special guest with the ID "SCREENSHARE" 
	 * - The identifier here matches the ID referenced in browser source links used in broadcasting software.
	 */
	slot_id: string;
	/** Flag determining whether or not the guest is visible in the browser source in the host’s streaming software. */
	is_live: boolean;
	/** User ID of the guest assigned to this slot. */
	user_id: string;
	/** **Integer**. Value from 0 to 200 representing the host’s volume setting for this guest. The default is **100**. */
	volume: number;
	/** Timestamp when this guest was assigned a slot in the session. */
	assigned_at: string;
	/** Information about the guest’s audio settings */
	audio: AudioSettings;
	/** Information about the guest’s video settings */
	video: VideoSettings;
}

export interface AudioSettings {
	/** Flag determining whether the host is allowing the guest’s audio to be seen or heard within the session. */
	is_host_enabled: boolean;
	/** Flag determining whether the guest is allowing their audio to be transmitted to the session. */
	is_guest_enabled: boolean;
	/** Flag determining whether the guest has an appropriate audio device available to be transmitted to the session. */
	is_available: boolean;
}

export interface VideoSettings {
	/** Flag determining whether the host is allowing the guest’s video to be seen or heard within the session. */
	is_host_enabled: boolean;
	/** Flag determining whether the guest is allowing their video to be transmitted to the session. */
	is_guest_enabled: boolean;
	/** Flag determining whether the guest has an appropriate video device available to be transmitted to the session. */
	is_available: boolean;
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "guest_star/session",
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
 * ## [Get Guest Star Session](https://dev.twitch.tv/docs/api/reference/#get-guest-star-session)
 * Gets information about an ongoing Guest Star session for a particular channel.

 * ### Response Codes
 * Code|Meaning
 * -|-
 * 200 OK|Successfully retrieved the Guest Star session.
 * 400 Bad Request|Missing `broadcaster_id` 
 * ㅤ|Missing `moderator_id`
 * 401 Unauthenticated|`moderator_id` and user token do not match
 * ㅤ|The user access token must include the **channel:read:guest_star** or **channel:manage:guest_star** scope if `moderator_id` matches `broadcaster_id`, or the **moderator:read:guest_star** or **moderator:manage:guest_star** scope if it doesn't.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}