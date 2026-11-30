import * as Main from "../../..";
import { Extension, Views, ViewMobile, ViewPanel, ViewVideoOverlay, ViewComponent, ViewConfig } from "../get";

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
	/** The ID of the extension to get. */
	extension_id: string;
	/** The version of the extension to get. If not specified, it returns the latest version. */
	extension_version?: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	/** A list that contains the specified extension. */
	data: [Extension];
}

export { Extension, Views, ViewMobile, ViewPanel, ViewVideoOverlay, ViewComponent, ViewConfig };

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "extensions/released",
		method: "GET",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			extension_id: params.extension_id,
			extension_version: params.extension_version,
		},
		...params.config,
	};
}

/**
 * ## [Get Released Extensions](https://dev.twitch.tv/docs/api/reference/#get-released-extensions)
 * Gets information about a released extension. Returns the extension if its `state` is Released.

 * ### Response Codes
 * Code|Description
 * -|-
 * 200 OK|Successfully retrieved the extension.
 * 400 Bad Request|The `extension_id` query parameter is required.
 * 401 Unauthorized|The Authorization header must specify an app access token or user access token.
 * ㅤ|The access token is not valid.
 * ㅤ|The ID in the Client-Id header must match the client ID in the access token.
 * ㅤ|The version specified in the `extension_version` query parameter isn't released.
 * 404 Not Found|The extension specified in the `extension_id` query parameter was not found or doesn't have a released version.
 * ㅤ|The version specified in the `extension_version` query parameter was not found or was deleted.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}