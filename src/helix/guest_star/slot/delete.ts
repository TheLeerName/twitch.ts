import * as Main from "../../..";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes scopes `channel:manage:guest_star` or `moderator:manage:guest_star`. It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** The ID of the broadcaster running the Guest Star session. */
	broadcaster_id: string;
	/** The ID of the broadcaster or a user that has permission to moderate the broadcaster’s chat room. This ID must match the user ID in the user access token. */
	moderator_id: string;
	/** The ID of the Guest Star session in which to remove the slot assignment. */
	session_id: string;
	/** The Twitch User ID corresponding to the guest to remove from the session. */
	guest_id: string;
	/** The slot ID representing the slot assignment to remove from the session. */
	slot_id: string;
	/** Flag signaling that the guest should be reinvited to the session, sending them back to the invite queue. */
	should_reinvite_guest?: boolean;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "guest_star/slot",
		method: "DELETE",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			broadcaster_id: params.broadcaster_id,
			moderator_id: params.moderator_id,
			session_id: params.session_id,
			guest_id: params.guest_id,
			slot_id: params.slot_id,
			should_reinvite_guest: params.should_reinvite_guest,
		},
		...params.config,
	};
}

/**
 * ## [Delete Guest Star Slot](https://dev.twitch.tv/docs/api/reference/#delete-guest-star-slot)
 * Allows a caller to remove a slot assignment from a user participating in an active Guest Star session. This revokes their access to the session immediately and disables their access to publish or subscribe to media within the session.

 * ### Response Codes
 * Code|Meaning
 * -|-
 * 204 No Content|Successfuly removed user from slot
 * 400 Bad Request|Missing `broadcaster_id` 
 * ㅤ|Missing `moderator_id` 
 * ㅤ|Missing or invalid `session_id` 
 * ㅤ|Missing `guest_id` 
 * ㅤ|Missing or invalid `slot_id`
 * 401 Unauthorized|The ID in `moderator_id` must match the user ID in the user access token.
 * ㅤ|The user access token must include the **channel:manage:guest_star** scope if `moderator_id` matches `broadcaster_id`, or the **moderator:manage:guest_star** scope if it doesn't.
 * 403 Forbidden|`moderator_id` is not a [Guest Star moderator](https://help.twitch.tv/s/article/stream-together#settings:~:text=Stream%20Together%20mods%20can%20take%20actions%20like%20inviting%20guests%2C%20reporting%20guests%2C%20removing%20guests%2C%20muting%20guests%2C%20and%20turning%20off%20guests%20video.)
 * ㅤ|The request is attempting to modify a restricted slot
 * 404 Not Found|The user in `guest_id` doesn't have a slot in the session
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<{}, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}