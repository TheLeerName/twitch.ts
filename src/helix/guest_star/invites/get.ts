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
	/** The ID of the broadcaster running the Guest Star session. */
	broadcaster_id: string;
	/** The ID of the broadcaster or a user that has permission to moderate the broadcaster’s chat room. This ID must match the `user_id` in the user access token. */
	moderator_id: string;
	/** The session ID to query for invite status. */
	session_id: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	/** A list of invite objects describing the invited user as well as their ready status. */
	data: InvitedUser[];
}

export interface InvitedUser {
	/** Twitch User ID corresponding to the invited guest */
	user_id: string;
	/** Timestamp when this user was invited to the session. */
	invited_at: string;
	/**
	 * Status representing the invited user’s join state. Can be one of the following: 
	 * - `INVITED`: The user has been invited to the session but has not acknowledged it. 
	 * - `ACCEPTED`: The invited user has acknowledged the invite and joined the waiting room, but may still be setting up their media devices or otherwise preparing to join the call. 
	 * - `READY`: The invited user has signaled they are ready to join the call from the waiting room.
	 */
	status: "INVITED" | "ACCEPTED" | "READY";
	/** Flag signaling that the invited user has chosen to disable their local video device. The user has hidden themselves, but they may choose to reveal their video feed upon joining the session. */
	is_video_enabled: boolean;
	/** Flag signaling that the invited user has chosen to disable their local audio device. The user has muted themselves, but they may choose to unmute their audio feed upon joining the session. */
	is_audio_enabled: boolean;
	/** Flag signaling that the invited user has a video device available for sharing. */
	is_video_available: boolean;
	/** Flag signaling that the invited user has an audio device available for sharing. */
	is_audio_available: boolean;
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "guest_star/invites",
		method: "GET",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			broadcaster_id: params.broadcaster_id,
			moderator_id: params.moderator_id,
			session_id: params.session_id,
		},
		...params.config,
	};
}

/**
 * ## [Get Guest Star Invites](https://dev.twitch.tv/docs/api/reference/#get-guest-star-invites)
 * Provides the caller with a list of pending invites to a Guest Star session.

 * ### Response Codes
 * Code|Meaning
 * -|-
 * 200 OK|Successfully retrieved the broadcaster’s Guest Star invites.
 * 400 Bad Request|Missing `broadcaster_id` 
 * ㅤ|Missing `moderator_id`
 * ㅤ|Missing `session_id`
 * ㅤ|Invalid `session_id`
 * 401 Uauthorized|The ID in `moderator_id` must match the user ID in the user access token.
 * ㅤ|The user access token must include the **channel:read:guest_star** or **channel:manage:guest_star** scope if `moderator_id` matches `broadcaster_id`, or the **moderator:read:guest_star** or **moderator:manage:guest_star** scope if it doesn't.
 * 403 Forbidden|The user specified in the `moderator_id` is not permitted to view the broadcaster's invites.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}