import * as Main from "../../..";

/**
 * ## [automod.terms.update](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#automodtermsupdate)
 * Sends a notification when a term is added to or removed from the broadcaster's AutoMod blocked terms or permitted terms list. Changes to private terms are not sent. Adding a term that's on the other list moves it to the new list. You receive only the **add_blocked** or **add_permitted** notification, not a **remove_permitted** or **remove_blocked** notification for the list the term left. If the broadcaster removes a blocked term without logging the removal for moderators, no notification is sent.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `moderator:manage:automod` scope. The User ID associated with the token must match the `moderator_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `moderator:manage:automod` scope for the user represented by the `moderator_user_id` event condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "automod.terms.update";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "automod.terms.update", version: "1", condition, transport};
}

export interface Condition {
	/** User ID of the broadcaster (channel). */
	broadcaster_user_id: string;
	/** User ID of the moderator. */
	moderator_user_id: string;
}

/**
 * ## [automod.terms.update](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#automodtermsupdate)
 * Sends a notification when a term is added to or removed from the broadcaster's AutoMod blocked terms or permitted terms list. Changes to private terms are not sent. Adding a term that's on the other list moves it to the new list. You receive only the **add_blocked** or **add_permitted** notification, not a **remove_permitted** or **remove_blocked** notification for the list the term left. If the broadcaster removes a blocked term without logging the removal for moderators, no notification is sent.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `moderator:manage:automod` scope. The User ID associated with the token must match the `moderator_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `moderator:manage:automod` scope for the user represented by the `moderator_user_id` event condition.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "automod.terms.update" && message.metadata.subscription_version === "1";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export interface PayloadEvent {
	/** The ID of the broadcaster specified in the request. */
	broadcaster_user_id: string;
	/** The login of the broadcaster specified in the request. */
	broadcaster_user_login: string;
	/** The user name of the broadcaster specified in the request. */
	broadcaster_user_name: string;
	/** The ID of the moderator who changed the channel settings. */
	moderator_user_id: string;
	/** The moderator’s login. */
	moderator_user_login: string;
	/** The moderator’s user name. */
	moderator_user_name: string;
	/**
	 * The status change applied to the terms. Possible options are: 
	 * - add_permitted
	 * - remove_permitted
	 * - add_blocked
	 * - remove_blocked
	 */
	action: "add_permitted" | "remove_permitted" | "add_blocked" | "remove_blocked";
	/** Indicates whether this term was added due to an Automod message approve/deny action. */
	from_automod: boolean;
	/** The list of terms that had a status change. */
	terms: string[];
}