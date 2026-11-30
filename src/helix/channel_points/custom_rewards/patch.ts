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
	/** The ID of the broadcaster that’s updating the reward. This ID must match the user ID found in the OAuth token. */
	broadcaster_id: string;
	/** The ID of the reward to update. */
	id: string;
}

/** The body of the request should contain only the fields you’re updating. */
export interface RequestBody {
	/** The reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards. */
	title?: string;
	/** The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters. */
	prompt?: string;
	/** **64-bit Integer**. The cost of the reward, in channel points. The minimum is 1 point. */
	cost?: number;
	/** The background color to use for the reward. Specify the color using Hex format (for example, \#00E5CB). */
	background_color?: string;
	/** A Boolean value that indicates whether the reward is enabled. Set to **true** to enable the reward. Viewers see only enabled rewards. */
	is_enabled?: boolean;
	/** A Boolean value that determines whether users must enter information to redeem the reward. Set to **true** if user input is required. See the `prompt` field. */
	is_user_input_required?: boolean;
	/** A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). Set to **true** to limit redemptions. */
	is_max_per_stream_enabled?: boolean;
	/** **64-bit Integer**. The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1. */
	max_per_stream?: number;
	/** A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see `max_per_user_per_stream`). The minimum value is 1. Set to **true** to limit redemptions. */
	is_max_per_user_per_stream_enabled?: boolean;
	/** **64-bit Integer**. The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**. */
	max_per_user_per_stream?: number;
	/** A Boolean value that determines whether to apply a cooldown period between redemptions. Set to **true** to apply a cooldown period. For the duration of the cooldown period, see `global_cooldown_seconds`. */
	is_global_cooldown_enabled?: boolean;
	/** **64-bit Integer**. The cooldown period, in seconds. Applied only if `is_global_cooldown_enabled` is **true**. The minimum value is 1; however, for it to be shown in the Twitch UX, the minimum value is 60. */
	global_cooldown_seconds?: number;
	/** A Boolean value that determines whether to pause the reward. Set to **true** to pause the reward. Viewers can’t redeem paused rewards.. */
	is_paused?: boolean;
	/** A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process. */
	should_redemptions_skip_request_queue?: boolean;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters & RequestBody;

export interface ResponseBody {
	/** The list contains the single reward that you updated. */
	data: [CustomReward];
}

export { CustomReward, Image, MaxPerStreamSetting, MaxPerUserPerStreamSetting, GlobalCooldownSetting };

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "channel_points/custom_rewards",
		method: "PATCH",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
			"content-type": "application/json",
		},
		params: {
			broadcaster_id: params.broadcaster_id,
			id: params.id,
		},
		data: JSON.stringify({
			title: params.title,
			prompt: params.prompt,
			cost: params.cost,
			background_color: params.background_color,
			is_enabled: params.is_enabled,
			is_user_input_required: params.is_user_input_required,
			is_max_per_stream_enabled: params.is_max_per_stream_enabled,
			max_per_stream: params.max_per_stream,
			is_max_per_user_per_stream_enabled: params.is_max_per_user_per_stream_enabled,
			max_per_user_per_stream: params.max_per_user_per_stream,
			is_global_cooldown_enabled: params.is_global_cooldown_enabled,
			global_cooldown_seconds: params.global_cooldown_seconds,
			is_paused: params.is_paused,
			should_redemptions_skip_request_queue: params.should_redemptions_skip_request_queue,
		}),
		...params.config,
	};
}

/**
 * ## [Update Custom Reward](https://dev.twitch.tv/docs/api/reference/#update-custom-reward)
 * Updates a custom reward. The app used to create the reward is the only app that may update the reward.

 * **NOTE:** Each limit setting is updated as a pair: `is_max_per_stream_enabled` with `max_per_stream`, `is_max_per_user_per_stream_enabled` with `max_per_user_per_stream`, and `is_global_cooldown_enabled` with `global_cooldown_seconds`. If you specify one field of a pair, also specify the other; the field you omit is set to **false** or **0**. For example, specifying only `max_per_stream` turns off the per-stream limit.

 * ### Response Codes
 * HTTP Code|Description
 * -|-
 * 200 OK|Successfully updated the custom reward.
 * 400 Bad Request|The `broadcaster_id` query parameter is required.
 * ㅤ|The `id` query parameter is required.
 * ㅤ|The `title` must contain a minimum of 1 character and a maximum of 45 characters.
 * ㅤ|The `title` must be unique amongst all of the broadcaster's custom rewards.
 * ㅤ|The `cost` field must contain a minimum of 1 point.
 * ㅤ|The `background_color` must be in Hex format (for example, #00E5CB).
 * ㅤ|AutoMod rejected the content in the title or prompt field.
 * ㅤ|If `is_max_per_stream_enabled` is **true**, the minimum value for `max_per_stream` is 1.
 * ㅤ|If `is_max_per_user_per_stream_enabled` is **true**, the minimum value for `max_per_user_per_stream` is 1.
 * ㅤ|If `is_global_cooldown_enabled` is **true**, the minimum value for `global_cooldown_seconds` is 1 and the maximum is 604800.
 * ㅤ|The `max_per_stream` field is required if `is_max_per_stream_enabled` is **true**.
 * ㅤ|The `max_per_user_per_stream` field is required if `is_max_per_user_per_stream_enabled` is **true**.
 * ㅤ|The `global_cooldown_seconds` field is required if `is_global_cooldown_enabled` is **true**.
 * 401 Unauthorized|The Authorization header is required and must specify a user access token.
 * ㅤ|The user access token must include the **channel:manage:redemptions** scope.
 * ㅤ|The ID in `broadcaster_id` must match the user ID in the user access token.
 * ㅤ|The OAuth token is not valide.
 * ㅤ|The ID in the Client-Id header must match the Client ID in the OAuth token.
 * 403 Forbidden|The ID in the Client-Id header must match the client ID used to create the custom reward.
 * ㅤ|The broadcaster is not a partner or affiliate.
 * 404 Not Found|The custom reward specified in the `id` query parameter was not found.
 * 500 Internal Server Error|An internal server error occurred. Please report this issue on [our issue tracker](https://github.com/twitchdev/issues/).
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}