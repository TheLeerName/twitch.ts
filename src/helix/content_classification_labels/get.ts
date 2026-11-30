import * as Main from "../..";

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
	/**
	 * Locale for the Content Classification Labels. You may specify a maximum of 1 locale. Default: '"en-US"'

	 * Supported locales: `ar-SA`, `bg-BG`, `cs-CZ`, `da-DK`, `de-DE`, `el-GR`, `en-GB`, `en-US`, `es-ES`, `es-MX`, `fi-FI`, `fr-FR`, `hu-HU`, `it-IT`, `ja-JP`, `ko-KR`, `nl-NL`, `no-NO`, `pl-PL`, `pt-BR`, `pt-PT`, `ro-RO`, `ru-RU`, `sk-SK`, `sv-SE`, `th-TH`, `tr-TR`, `uk-UA`, `vi-VN`, `zh-CN`, `zh-TW`

	 * If the locale isn't supported, the closest supported locale is used, or `en-US` if none is close.
	 */
	locale?:
	| "en-US"
	| "ar-SA"
	| "bg-BG"
	| "cs-CZ"
	| "da-DK"
	| "de-DE"
	| "el-GR"
	| "en-GB"
	| "es-ES"
	| "es-MX"
	| "fi-FI"
	| "fr-FR"
	| "hu-HU"
	| "it-IT"
	| "ja-JP"
	| "ko-KR"
	| "nl-NL"
	| "no-NO"
	| "pl-PL"
	| "pt-BR"
	| "pt-PT"
	| "ro-RO"
	| "ru-RU"
	| "sk-SK"
	| "sv-SE"
	| "th-TH"
	| "tr-TR"
	| "uk-UA"
	| "vi-VN"
	| "zh-CN"
	| "zh-TW";
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	/** A list that contains information about the available content classification labels. */
	data: ContentClassificationLabel[];
}

export interface ContentClassificationLabel {
	/** Unique identifier for the CCL. */
	id: string;
	/** Localized description of the CCL. */
	description: string;
	/** Localized name of the CCL. */
	name: string;
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "content_classification_labels",
		method: "GET",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			locale: params.locale,
		},
		...params.config,
	};
}

/**
 * ## [Get Content Classification Labels](https://dev.twitch.tv/docs/api/reference/#get-content-classification-labels)
 * Gets information about Twitch content classification labels.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}