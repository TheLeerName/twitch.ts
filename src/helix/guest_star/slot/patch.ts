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
	/** The ID of the broadcaster or a user that has permission to moderate the broadcaster’s chat room. This ID must match the `user_id` in the user access token. */
	moderator_id: string;
	/** The ID of the Guest Star session in which to update slot settings. */
	session_id: string;
	/** The slot assignment previously assigned to a user. */
	source_slot_id: string;
	/** The slot to move this user assignment to. If the destination slot is occupied, the user assigned will be swapped into `source_slot_id`. */
	destination_slot_id: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "guest_star/slot",
		method: "PATCH",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			broadcaster_id: params.broadcaster_id,
			moderator_id: params.moderator_id,
			session_id: params.session_id,
			source_slot_id: params.source_slot_id,
			destination_slot_id: params.destination_slot_id,
		},
		...params.config,
	};
}

/**
 * ## [Update Guest Star Slot](https://dev.twitch.tv/docs/api/reference/#update-guest-star-slot)
 * Allows a user to update the assigned slot for a particular user within the active Guest Star session.

 * ### Response Codes
 * Code|Meaning
 * -|-
 * 204 No Content|Successfuly updated slot(s)
 * 400 Bad Request|Missing `broadcaster_id`
 * ㅤ|Missing `session_id`
 * ㅤ|Missing `source_slot_id`
 * ㅤ|Missing `destination_slot_id`
 * ㅤ|`source_slot_id` or `destination_slot_id` is not a guest slot ("1" through "5")
 * 401 Unauthorized|The ID in `moderator_id` must match the user ID in the user access token.
 * ㅤ|The user access token must include the **channel:manage:guest_star** scope if `moderator_id` matches `broadcaster_id`, or the **moderator:manage:guest_star** scope if it doesn't.
 * 403 Forbidden|The user in `moderator_id` isn't in the session, and isn't the broadcaster or one of the broadcaster's [Guest Star moderators](https://help.twitch.tv/s/article/stream-together#settings:~:text=Stream%20Together%20mods%20can%20take%20actions%20like%20inviting%20guests%2C%20reporting%20guests%2C%20removing%20guests%2C%20muting%20guests%2C%20and%20turning%20off%20guests%20video.)
 * 404 Not Found|`session_id` not found, or the session has ended
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<{}, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}