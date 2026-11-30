import * as Main from "../../..";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) or [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** The ID of the extension to get. Returns the list of broadcasters that are live and that have installed or activated this extension. */
	extension_id: string;
	/** **Integer**. The specific maximum number of items per page in the response. The actual number returned may be less than this limit. [Read More](https://dev.twitch.tv/docs/api/guide#pagination) */
	first?: number;
	/** The cursor used to get the next page of results. The `pagination` field in the response contains the cursor’s value. [Read More](https://dev.twitch.tv/docs/api/guide#pagination) */
	after?: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	/** The list of broadcasters that are streaming live and that have installed or activated the extension. */
	data: LiveBroadcaster[];
	/** This field contains the cursor used to page through the results. The field is empty if there are no more pages left to page through. Note that this field is a string compared to other endpoints that use a **Pagination** object. [Read More](https://dev.twitch.tv/docs/api/guide#pagination) */
	pagination?: string;
}

export interface LiveBroadcaster {
	/** The ID of the broadcaster that is streaming live and has installed or activated the extension. */
	broadcaster_id: string;
	/** The broadcaster’s display name. */
	broadcaster_name: string;
	/** The name of the category or game being streamed. */
	game_name: string;
	/** The ID of the category or game being streamed. */
	game_id: string;
	/** The title of the broadcaster’s stream. May be an empty string if not specified. */
	title: string;
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "extensions/live",
		method: "GET",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			extension_id: params.extension_id,
			first: params.first,
			after: params.after,
		},
		...params.config,
	};
}

/**
 * ## [Get Extension Live Channels](https://dev.twitch.tv/docs/api/reference/#get-extension-live-channels)
 * Gets a list of broadcasters that are streaming live and have installed or activated the extension.

 * It may take a few minutes for the list to include or remove broadcasters that have recently gone live or stopped broadcasting.

 * If the extension requires configuration through the configuration service, the list includes only broadcasters whose broadcaster and developer configuration segments have the required versions.

 * ### Response Codes
 * Code|Description
 * -|-
 * 200 OK|Successfully retrieved the list of broadcasters. The list is empty if no broadcasters that use the extension are streaming live.
 * 400 Bad Request|The `extension_id` query parameter is required.
 * ㅤ|The `first` query parameter is outside the allowed range of values.
 * ㅤ|The pagination cursor is not valid.
 * 401 Unauthorized|The Authorization header is required and must specify an app access token or user access token.
 * ㅤ|The access token is not valid.
 * ㅤ|The ID in the Client-Id header must match the client ID in the access token.
 * 404 Not Found|The extension specified in the `extension_id` query parameter was not found or hasn't been released.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}