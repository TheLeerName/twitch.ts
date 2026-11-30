import * as Main from "../../..";
import { CustomReward, Image, MaxPerStreamSetting, MaxPerUserPerStreamSetting, GlobalCooldownSetting } from "./get";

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
	/** The ID of the broadcaster to add the custom reward to. This ID must match the user ID found in the OAuth token. */
	broadcaster_id: string;
}

export interface RequestBody {
	/** The custom reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards. */
	title: string;
	/** **64-bit Integer**. The cost of the reward, in Channel Points. The minimum is 1 point and the maximum is 1,000,000,000 points. */
	cost: number;
	/** The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. */
	prompt?: string;
	/** A Boolean value that determines whether the reward is enabled. Viewers see only enabled rewards. The default is **true**. */
	is_enabled?: boolean;
	/** The background color to use for the reward. Specify the color using Hex format (for example, #9147FF). */
	background_color?: string;
	/** A Boolean value that determines whether the user needs to enter information when redeeming the reward. See the `prompt` field. The default is **false**. */
	is_user_input_required?: boolean;
	/** A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). The default is **false**. */
	is_max_per_stream_enabled?: boolean;
	/** **Integer**. The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1. */
	max_per_stream?: number;
	/** A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see the `max_per_user_per_stream` field). The default is **false**. */
	is_max_per_user_per_stream_enabled?: boolean;
	/** **Integer**. The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**. The minimum value is 1. */
	max_per_user_per_stream?: number;
	/** A Boolean value that determines whether to apply a cooldown period between redemptions (see the `global_cooldown_seconds` field for the duration of the cooldown period). The default is **false**. */
	is_global_cooldown_enabled?: boolean;
	/** **Integer**. The cooldown period, in seconds. Applied only if the `is_global_cooldown_enabled` field is **true**. The minimum value is 1; however, the minimum value is 60 for it to be shown in the Twitch UX. */
	global_cooldown_seconds?: number;
	/** A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process. The default is **false**. */
	should_redemptions_skip_request_queue?: boolean;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters & RequestBody;

export interface ResponseBody {
	/** A list that contains the single custom reward you created. */
	data: [CustomReward];
}

export { CustomReward, Image, MaxPerStreamSetting, MaxPerUserPerStreamSetting, GlobalCooldownSetting };

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "channel_points/custom_rewards",
		method: "POST",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
			"content-type": "application/json",
		},
		params: {
			broadcaster_id: params.broadcaster_id,
		},
		data: JSON.stringify({
			title: params.title,
			cost: params.cost,
			prompt: params.prompt,
			is_enabled: params.is_enabled,
			background_color: params.background_color,
			is_user_input_required: params.is_user_input_required,
			is_max_per_stream_enabled: params.is_max_per_stream_enabled,
			max_per_stream: params.max_per_stream,
			is_max_per_user_per_stream_enabled: params.is_max_per_user_per_stream_enabled,
			max_per_user_per_stream: params.max_per_user_per_stream,
			is_global_cooldown_enabled: params.is_global_cooldown_enabled,
			global_cooldown_seconds: params.global_cooldown_seconds,
			should_redemptions_skip_request_queue: params.should_redemptions_skip_request_queue,
		}),
		...params.config,
	};
}

/**
 * ## [Create Custom Rewards](https://dev.twitch.tv/docs/api/reference/#create-custom-rewards)
 * Creates a Custom Reward in the broadcaster’s channel. The maximum number of custom rewards per channel is 50, which includes both enabled and disabled rewards.

 * ### Response Codes
 * HTTP Code|Description
 * -|-
 * 200 OK|Successfully created the custom reward.
 * 400 Bad Request|The request exceeds the maximum number of rewards allowed per channel.
 * ㅤ|The `broadcaster_id` query parameter is required.
 * ㅤ|The `title` field is required.
 * ㅤ|The `title` must contain a minimum of 1 character and a maximum of 45 characters.
 * ㅤ|The `title` must be unique amongst all of the broadcaster's custom rewards.
 * ㅤ|The `cost` field is required.
 * ㅤ|The `cost` field must contain a minimum of 1 point.
 * ㅤ|The `background_color` must be in Hex format (for example, #9147FF).
 * ㅤ|AutoMod rejected the content in the title or prompt field.
 * ㅤ|If `is_max_per_stream_enabled` is **true**, the minimum value for `max_per_stream` is 1.
 * ㅤ|If `is_max_per_user_per_stream_enabled` is **true**, the minimum value for `max_per_user_per_stream` is 1.
 * ㅤ|If `is_global_cooldown_enabled` is **true**, the minimum value for `global_cooldown_seconds` is 1.
 * 401 Unauthorized|The Authorization header is required and must specify a user access token.
 * ㅤ|The user access token is missing the **channel:manage:redemptions** scope.
 * ㅤ|The ID in `broadcaster_id` must match the user ID in the user access token.
 * ㅤ|The OAuth token is not valid.
 * ㅤ|The ID in the Client-Id header must match the Client ID in the OAuth token.
 * 403 Forbidden|The broadcaster is not a partner or affiliate.
 * 500 Internal Server Error|An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}