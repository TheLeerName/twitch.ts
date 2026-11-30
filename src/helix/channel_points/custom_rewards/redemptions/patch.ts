import * as Main from "../../../..";
import type { RewardRedemption, Reward } from "./get";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes scope `channel:manage:redemptions`. It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** A list of IDs that identify the redemptions to update. You may specify a maximum of 50 IDs. */
	id: string | string[];
	/** The ID of the broadcaster that’s updating the redemption. This ID must match the user ID in the user access token. */
	broadcaster_id: string;
	/** The ID that identifies the reward that’s been redeemed. */
	reward_id: string;
}

export interface RequestBody {
	/**
	 * The status to set the redemption to. Possible values are:
	 * - CANCELED
	 * - FULFILLED

	 * Setting the status to CANCELED refunds the user’s channel points.
	 */
	status: "CANCELED" | "FULFILLED";
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters & RequestBody;

export interface ResponseBody {
	/** The list contains the single redemption that you updated. */
	data: [RewardRedemption];
}

export { RewardRedemption, Reward };

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "channel_points/custom_rewards/redemptions",
		method: "PATCH",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
			"content-type": "application/json",
		},
		params: {
			id: params.id,
			broadcaster_id: params.broadcaster_id,
			reward_id: params.reward_id,
		},
		data: JSON.stringify({
			status: params.status,
		}),
		...params.config,
	};
}

/**
 * ## [Update Redemption Status](https://dev.twitch.tv/docs/api/reference/#update-redemption-status)
 * Updates a redemption’s status. You may update a redemption only if its status is UNFULFILLED. The app used to create the reward is the only app that may update the redemption.

 * ### Response Codes
 * HTTP Code|Description
 * -|-
 * 200 OK|Successfully updated the redemption’s status.
 * 400 Bad Request|The `broadcaster_id` query parameter is required.
 * ㅤ|The `reward_id` query parameter is required.
 * ㅤ|The `id` query parameter is required.
 * ㅤ|The `status` field is required and must be CANCELED or FULFILLED.
 * 401 Unauthorized|The Authorization header is required and must specify a user access token.
 * ㅤ|The user access token must include the **channel:manage:redemptions** scope.
 * ㅤ|The ID in broadcaster_id must match the user ID in the user access token.
 * ㅤ|The OAuth token is not valid.
 * ㅤ|The ID in the Client-Id header must match the Client ID in the OAuth token.
 * 403 Forbidden|The ID in the Client-Id header must match the client ID used to create the custom reward.
 * ㅤ|The broadcaster is not a partner or affiliate.
 * 404 Not Found|The custom reward specified in the `reward_id` query parameter was not found.
 * ㅤ|None of the redemptions specified using the `id` query parameter were found among the reward's UNFULFILLED redemptions.
 * 500 Internal Server Error|An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}