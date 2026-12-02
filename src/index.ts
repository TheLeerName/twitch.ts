import axios, { AxiosError, AxiosRequestConfig } from "axios";

export namespace Options {
	export let apiPath = "https://api.twitch.tv/";
	export let apiHelixPath = `${apiPath}helix/`;
	export let idOAuth2Path = "https://id.twitch.tv/oauth2/";
	export let eventSubWSPath = "wss://eventsub.wss.twitch.tv/ws";
	/** Change this with `setTwitchCLIMode` */
	export let twitchCLIMode = false;
	/** https://dev.twitch.tv/docs/cli */
	export function setTwitchCLIMode(twitchCLIMode: boolean) {
		Options.twitchCLIMode = twitchCLIMode;
		if (twitchCLIMode) {
			Options.apiPath = "http://localhost:8080/";
			Options.apiHelixPath = `${Options.apiPath}mock/`;
			Options.idOAuth2Path = `${Options.apiPath}auth/`;
			Options.eventSubWSPath = "ws://127.0.0.1:8080/ws";
		}
		else {
			Options.apiPath = "https://api.twitch.tv/";
			Options.apiHelixPath = `${Options.apiPath}helix/`;
			Options.idOAuth2Path = "https://id.twitch.tv/oauth2/";
			Options.eventSubWSPath = "wss://eventsub.wss.twitch.tv/ws";
		}
	}
}

export interface RequestParameters {
	config?: AxiosRequestConfig;
}

export interface Data {
	/** A boolean indicating whether the response was successful (status in the range `200` – `299`) or not. */
	ok: true;
	/** The HTTP status code of the response. */
	status: number;
	/** The status message corresponding to the status code. (e.g., `OK` for `200`). */
	statusText: string;
	/** HTTP response headers. */
	headers: axios.AxiosResponse["headers"];
}

export interface Error extends Pick<axios.AxiosResponse, "headers" | "status"> {
	/** A boolean indicating whether the response was successful (status in the range `200` – `299`) or not. */
	ok: false;
	/** The HTTP status code of the response. */
	status: number;
	/** The status message corresponding to the status code. (e.g., `OK` for `200`). */
	statusText: string;
	/** Returned from Twitch API detailed error message. */
	message: string;
	/** HTTP response headers. */
	headers: axios.AxiosResponse["headers"];
}

export const axiosInstance = axios.create();

export async function axiosRequest<TData extends Data, TError extends Error>(config: AxiosRequestConfig): Promise<TData | TError> {
	try {
		const response = await axiosInstance(config);
		return {ok: true, status: response.status, statusText: response.status, headers: response.headers, ...response.data};
	}
	catch(error) {
		if (axios.isAxiosError(error)) {
			const axiosError = error as AxiosError;
			if (!axiosError.response)
				return {ok: false, status: 503, statusText: "Service Unavailable", message: axiosError.message, headers: {}} as TError;
			if (typeof axiosError.response.data === "object")
				return {ok: false, status: axiosError.response.status, statusText: axiosError.response.statusText, message: axiosError.message, headers: axiosError.response.headers, ...axiosError.response.data} as TError;
			return {ok: false, status: axiosError.response.status, statusText: axiosError.response.statusText, message: `${axiosError.response.data}`, headers: axiosError.response.headers} as TError;
		}
		throw error;
	}
}

export * as OAuth2 from "./oauth2";
export { AxiosRequestConfig } from "axios";
export * as Helix from "./helix";
export * as EventSub from "./eventsub";