import * as Main from "../../..";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * A signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to **external** and the `user_id` field to the ID of the user that owns the extension.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** The ID of the broadcaster that installed the extension on their channel. */
	broadcaster_id: string;
}

export interface RequestBody {
	/** The ID of the extension to update. */
	extension_id: string;
	/** The version of the extension to update. */
	extension_version: string;
	/** The required_configuration string to use with the extension. */
	required_configuration: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters & RequestBody;

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "extensions/required_configuration",
		method: "PUT",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
			"content-type": "application/json",
		},
		params: {
			broadcaster_id: params.broadcaster_id,
		},
		data: JSON.stringify({
			extension_id: params.extension_id,
			extension_version: params.extension_version,
			required_configuration: params.required_configuration,
		}),
		...params.config,
	};
}

/**
 * ## [Set Extension Required Configuration](https://dev.twitch.tv/docs/api/reference/#set-extension-required-configuration)
 * Updates the extension’s required_configuration string. Use this endpoint if your extension requires the broadcaster to configure the extension before activating it (to require configuration, you must select **Custom/My Own Service** in Extension [Capabilities](https://dev.twitch.tv/docs/extensions/life-cycle/#capabilities)). For more information, see [Required Configurations](https://dev.twitch.tv/docs/extensions/building#required-configurations) and [Setting Required Configuration](https://dev.twitch.tv/docs/extensions/building#setting-required-configuration-with-the-configuration-service-optional).

 * ### Response Codes
 * Code|Description
 * -|-
 * 204 No Content|Successfully updated the extension’s `required_configuration` string.
 * 400 Bad Request|The `broadcaster_id` query parameter is required.
 * ㅤ|The `extension_id` field is required.
 * ㅤ|The `extension_version` field is required.
 * ㅤ|The `required_configuration` field is required.
 * 401 Unauthorized|The Authorization header is required and must specify a JWT token.
 * ㅤ|The JWT token is not valid.
 * ㅤ|The Client-Id header is required.
 * ㅤ|The user in the JWT's `user_id` field isn't allowed to manage the extension specified in the `extension_id` field.
 * 404 Not Found|The extension version specified in the `extension_version` field was not found.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<{}, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}