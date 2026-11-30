import * as Main from "../../../..";
import { Emote, Image } from "../get";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes scope `user:read:emotes`. It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** The ID of the user. This ID must match the user ID in the user access token. */
	user_id: string;
	/** The cursor used to get the next page of results. The Pagination object in the response contains the cursor’s value. */
	after?: string;
	/**
	 * The User ID of a broadcaster you wish to get follower emotes of. Using this query parameter adds the broadcaster's follower emotes to the first page of results, if the user has access to them, for example, because the user follows the broadcaster.

	 * **NOTE:** The response includes a broadcaster's follower emotes only if you specify that broadcaster in this parameter. Subscribing to the broadcaster doesn't add them.
	 */
	broadcaster_id?: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	data: Emote[];
	/**
	 * A templated URL. Uses the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. 

	 *  For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL](https://dev.twitch.tv/docs/irc/emotes#cdn-template) format.
	 */
	template: string;
	/**
	 * Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. 

	 *  For more information about pagination support, see [Twitch API Guide - Pagination](https://dev.twitch.tv/docs/api/guide#pagination).
	 */
	pagination?: {
		/** The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter. */
		cursor?: string;
	};
}

export { Emote, Image };

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "chat/emotes/user",
		method: "GET",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			user_id: params.user_id,
			after: params.after,
			broadcaster_id: params.broadcaster_id,
		},
		...params.config,
	};
}

/**
 * ## [Get User Emotes](https://dev.twitch.tv/docs/api/reference/#get-user-emotes)
 * Retrieves emotes available to the user across all channels.

 * ### Response Codes
 * Code|Description
 * -|-
 * 200 OK|Successfully retrieved the emotes.
 * 400 Bad Request|The `user_id` query parameter is required.
 * ㅤ|The ID in the `user_id` query parameter is not valid.
 * ㅤ|The ID in the `broadcaster_id` query parameter is not valid.
 * ㅤ|The cursor specified in the `after` query parameter is not valid.
 * 401 Unauthorized|The ID in `user_id` must match the user ID in the user access token.
 * ㅤ|The Authorization header is required and must contain a user access token.
 * ㅤ|The user access token must include the **user:read:emotes** scope.
 * ㅤ|The access token is not valid.
 * ㅤ|The client ID specified in the Client-Id header does not match the client ID specified in the access token.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}