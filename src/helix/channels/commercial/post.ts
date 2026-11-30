import * as Main from "../../..";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) or [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) that includes scope `channel:edit:commercial`. It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestBody {
	/** The ID of the partner or affiliate broadcaster that wants to run the commercial. This ID must match the user ID found in the OAuth token. */
	broadcaster_id: string;
	/** **Integer**. The length of the commercial to run, in seconds. Twitch tries to serve a commercial that’s the requested length, but it may be shorter or longer. The maximum length you should request is 180 seconds. */
	length: number;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestBody;

export interface ResponseBody {
	/** An array that contains a single object with the status of your start commercial request. */
	data: [Commercial];
}

export interface Commercial {
	/** **Integer**. The length of the commercial you requested. If you request a commercial that’s longer than 180 seconds, the API uses 180 seconds. */
	length: number;
	/** A message that indicates whether Twitch was able to serve an ad. */
	message: string;
	/** **Integer**. The number of seconds you must wait before running another commercial. */
	retry_after: number;
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "channels/commercial",
		method: "POST",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
			"content-type": "application/json",
		},
		data: JSON.stringify({
			broadcaster_id: params.broadcaster_id,
			length: params.length,
		}),
		...params.config,
	};
}

/**
 * ## [Start Commercial](https://dev.twitch.tv/docs/api/reference/#start-commercial)
 * Starts a commercial on the specified channel.

 * **NOTE:** Only partners and affiliates may run commercials and they must be streaming live at the time.

 * **NOTE:** Only the broadcaster may start a commercial; the broadcaster’s editors and moderators may not start commercials on behalf of the broadcaster.

 * ### Response Codes
 * Code|Description
 * -|-
 * 200 OK|Successfully started the commercial.
 * 400 Bad Request|The `broadcaster_id` query parameter is required.
 * ㅤ|The `length` query parameter is required.
 * ㅤ|The ID in `broadcaster_id` is not valid.
 * ㅤ|To start a commercial, the broadcaster must be streaming live.
 * 401 Unauthorized|The ID in `broadcaster_id` must match the user ID in the user access token.
 * ㅤ|The Authorization header is required and must contain a user access token or an app access token.
 * ㅤ|The user access token must include the **channel:edit:commercial** scope.
 * ㅤ|If you use an app access token, the user in `broadcaster_id` must have authorized your app with the **channel:edit:commercial** scope.
 * ㅤ|The access token is not valid.
 * ㅤ|The client ID specified in the Client-Id header does not match the client ID specified in the access token.
 * 404 Not Found|The ID in `broadcaster_id` was not found.
 * 429 Too Many Requests|The broadcaster may not run another commercial until the cooldown period expires. The `retry_after` field in the previous start commercial response specifies the amount of time the broadcaster must wait between running commercials.
 * ㅤ|Another ad or snooze request for the channel is in progress. Try again shortly.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}