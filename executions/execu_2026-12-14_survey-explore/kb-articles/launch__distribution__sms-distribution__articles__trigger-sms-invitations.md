# Trigger SMS Invitations using Zoho Survey API

## What are Trigger SMS Invitations?

Triggers are events that cause a certain action to happen when a pre-defined event occurs. With Zoho Survey's SMS triggers, users can send survey forms as trigger invitations.  
Users can send SMS invitations using the Zoho Survey's REST API on any application by creating an SMS distribution (Contacts based on triggers).  

## Use Cases

**Hotel Customer Feedback**  
Suppose you are a restaurateur who wishes to know the customer feedback. Once the customer pays the bill you can send a survey to the customer's phone number via SMS to collect a review.  
**E-Commerce Survey**   
You can send an SMS to your customers after product delivery to verify the purchase as well as collect their feedback from your e-commerce system.  

## Terminologies :

1. **OAuth** - An industry-standard protocol that provides secure access to protected resources without giving away the user's password.  
2. **Client** - An application that sends requests to Zoho Survey to access the triggered invitations on behalf of the end-user.  
3. **Client ID** - A unique identifier you receive when you register your application with Zoho.  
4. **Client Secret** - A unique key generated when you register your application with Zoho. This must be kept confidential.  
5. **Grant Token** - A temporary token used to generate the Access and Refresh tokens. Generating an organization-specific grant token is a one-time process.  
6. **Access Token** - A token that is sent to the Zoho Survey API to access the triggered invitations of the user. The Access token provides secure and temporary access to Zoho Survey API .Each access token will be valid only for an hour and can be used only for the set of operations that are described in the scope.  
7. **Refresh Token** - A token that can be used to obtain new access tokens. This token has an unlimited lifetime until it is revoked by the end-user.  
8. **API Rate Limit** -The API rate limit is the maximum number of API calls that can be simultaneously active at any given point in time.  

## Pre-Requisites:

1. Valid Zoho Survey user credentials.  
2. Valid authentication token or OAuth to access Zoho Survey API.  
3. Should have configured the SMS distribution in the Zoho Survey portal.  

## How To Register your Application :

Enabling the API Trigger invitation begins with registering your client with the Zoho Developer Console.  

1. Register your application with Zoho's Developer console in order to generate your Client ID and Client Secret.  
2. Once the Client ID and Client Secret are generated, generate organization-specific Grant Token based on your client type using the scope "ZohoSurvey.invitation.CREATE". The Grant token is required only for specific clients like self clients and Server based applications.  
3. Copy the grant token that is generated. Learn More about generating the Client ID and Client Secret for various app types.  

## Generate Access Token and Refresh Token

Next, using the Grant token, generate an access token and refresh token with your domain-specific Zoho Accounts URL.  
![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a30176474824b8be3bfe5de87c6dd4f009c009a30ddf33d883aa73bf5a10a25603572c3e513eb47494705da47d39f5e152c51?inline=true)  
The following are the various domains and their corresponding accounts URLs.  

1. For US:<https://accounts.zoho.com>  
2. For AU: <https://accounts.zoho.com.au>  
3. For EU: <https://accounts.zoho.eu>  
4. For IN: <https://accounts.zoho.in>  
5. For CN: <https://accounts.zoho.com.cn>  
6. For JP: <https://accounts.zoho.jp>  
7. For CA(Canada): <https://accounts.zohocloud.ca>  
8. For SA(Saudi Arabia): <https://accounts.zoho.sa>  

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
**Note** :  

1. For server based applications, send an authorisation request with the access type parameter value as **'offline** '. If the value is offline, you will receive a refresh token along with an access token for the first time you make the request. Once the access token expires, you can use the refresh token to regenerate them.  
2. Each access token is valid for only 1 hour and can only be used for the operations defined in the scope.  
3. To generate a new access token, use the refresh token. A refresh token does not expire. Use the refresh token to re-generate access tokens when they expire.  

## How to Configure Trigger SMS Invitations?

Follow the steps below to configure Trigger SMS Invitations using either Zoho SMS Service or third party SMS apps.  

### Creating SMS Distribution using Zoho SMS Service

1. In the Zoho Survey portal, navigate to the Launch tab, then click**Create SMS** .  
   ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a3017c68f0e8c94bd8fcadbd540be1ba968bd9bb06d8c492271db64394d1b16f3b0821b1c0f64efa6a96d68caea460d304539?inline=true)  
2. Then select the Zoho SMS Service as the Connection. Click on the Import DLT file button and upload your DLT file containing the custom message to be sent as SMS.   
   ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a30179828a1ceb25d15234545285469eacab4760a1df8fc6c3697dfc0bea787797e0992055b3ce2d58b22e2ba5bf9c74f3c69?inline=true)  
3. Select the template you have uploaded, and click Use This.  
   ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a30170717bd0d595b6c3a9bed3c22d505c87504d92b45678815d71614c32a6f99cdda81cf2b384a0f602f33977ab149315289?inline=true)  
4. Select the variables you wish to replace the keys in the template.   
   ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a3017487e65a7fdef243f57a6a29934786779afba188670c96ee699b9c1302dc1c47db7a0323a43105906984a1423578b1727?inline=true)  
5. Ensure **{Surveylink}** variable is added as its a mandatory variable.  
   ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a301771d7af1141a73c28da743808a34f6ff21fd1be75c191acdca6abb7882ab6e7d1b5fcae1a7e71a333acd93bdba0450717?inline=true)  
6. Once the variables are added click**Save** .  
   ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a30178a3f711db9202791938b905042a658458f3ea4cd546312395076f664f62d0adab9803086a5de416c7157a3766c8c9400?inline=true)  
7. Verify the template message, and then click **Next** .   
   ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a30179f9b0533a1f4f4aa80dae9d3357adde6055c75b900434b330994f2f4b010b2f10e3a114ec98b6f36ccb27fa262b8afe5?inline=true)  
8. Then proceed to add the contacts.  

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
**Note** :  
The uploaded templates have an approval period, only after which they can be sent as SMS Invites. During the approval period, they can also be rejected.  
For SMS Service, the template cannot be edited. It can only be replaced or copied from an existing template by clicking the Copy an existing template ,  

### Creating SMS Distribution using Third-Party App

1. In the Zoho Survey portal, navigate to the Launch tab, then click Create SMS.  
   ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a3017e4d0bcb6908ff0219301361955815f7153ca8926b928061cb6f11c062587dd03a379830165d7057c89e60551ce844341?inline=true)  
2. Choose the Connection type. You can choose different connections by clicking the dropdown button.  
   ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a3017b3c5d6a27d74fe0ef2c348a5b643eeb9f89924e25ec7d9e0e5efefa6a461e730d31ca4688fea27b9d3545e32a968c4d9?inline=true)
3. Add a custom message using the rich text editor and then proceed to add the contacts by clicking **Next**.

## How to Choose Contacts to send the SMS Invites?

1. In the Send To section, choose Contacts based on triggers and click Next.  
   ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a3017888fd698c0688795a0372ed311511382bb1e4cf8f30b713c9db59302e917774565237a4b9e93452d15011a33ea4271f8?inline=true)  
2. Choose the frequency of triggers as One Time Invite or Recurring Invites.  
   ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a3017f746ffcc8fddaeb83feea4ea4881685e9d51e8057652e09afd11a11e18ddffa8b133206272b66086f6e35d71cc3bac99?inline=true)  
   1. **For One Time Invites:** Choose between the following options to set the frequency  
      1. **Immediately** - The SMS invitations will be sent immediately after the Trigger is configured  
         ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a3017a2ba80f9fd4d47d5b70dd04b3028190cb0880ec673290a33045a1cb93caf9a5fae2021300f577daa1e404306babf92d2?inline=true)  
      2. **After a delay** - The Trigger can be configured such that the SMS invites will be sent after a particular time interval after trigger initiation.  
         ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a3017aaf2fc00789d9538895ab714a3724f8b898000df63bc6ea88944c841648a2f0d445dab624d90b449a669ae7cd833225d?inline=true)  
      3. **At a specified date and time** - The invites can be scheduled to a specific date and time.  
         ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a3017b03ac9fbc8ff5cbe416f248c26f3754a6c4dd1b606a8fbea04d48efa984f5e2def3de6db29eded597dbe4b389bf7ef67?inline=true)  
      4. **At scheduled time slots** - The trigger can be configured as batches at specific time intervals.  
         ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a3017b992546a10d8600d6686b7daa0166ac177dcc635d79b5cf19f503f6f97a22088e27d5c95271592aee3070353f32ae505?inline=true)  
   2. For Recurring Invite:If you're choosing Recurring Invites, schedule the frequency of triggers.  
      ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a3017011c3b720011934ff723211f2fd626b5784780b038657eae023d011b0b18d2aca2b1769c21681d1a56b72ce752a187aa?inline=true)  
3. Once Create is clicked , the API Info will be displayed on the success screen, and can be viewed any time to check the API details under **Launch \> SMS\> Triggered Invitations** .  
   ![](https://desk.zoho.in/galleryDocuments/edbsnb9496fa2d74e427c08a68aa0552a3017154fed1ea2d125d6abba925dbddce587d82bc1b3a37e341c02ea99773d6f8960124ecfa6494ca253125f31f1a8701f29?inline=true)  

Copy the request URL and configure the variables as shown below:  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
**Note** :   
The API information is available in the Launch \> SMS Distribution \> Triggered Invitations \> View \> API  
++Method++ **POST**   
++Header++ Authorization: **Zoho-oauthtoken e4af2b6xxxxxxxxxxxxxbaaba**   
(key) (value)  
++Content-Type++ : **application/json**   
Method POST  
Header Authorization:**Zoho-oauthtoken e4af2b6xxxxxxxxxxxxxbaaba**   
(key) (value)  
Content-Type: application/json   
Request Body   

## Request Body:

|---------------|-----------|------------------------------------------------------------|
| Parameter     | Data type | Description                                                |
| EmailAddress  | string    | Specify the SMS address of the contact                     |
| phoneNumber\* | string    | Specify the phone number of the contact.                   |
| firstName     | string    | Specify the first name of the contact.                     |
| lastName      | string    | Specify the last name of the contact.                      |
| variableOne   | string    | You can add this variable field to collect additional data |
| variableTwo   | string    | You can add this variable field to collect additional data |
| variableThree | string    | You can add this variable field to collect additional data |
| variableFour  | string    | You can add this variable field to collect additional data |
| variableFive  | string    | You can add this variable field to collect additional data |
| variableSix   | string    | You can add this variable field to collect additional data |

\* Required fields  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)**Note**: You can add multiple contacts per POST request.

## Sample Request

Refer to the Sample request below to use the curl command for executing the API:  
curl "<https://survey.zoho.com/api/v1/external-private/portals/113436589/departments/soCNLR/surveys/123430000050422385/collectors/123430000050422419/distributions/123430000050460139/email/sendinvitation>"  
-H "Authorization: Zoho-oauthtoken 1000.e4af2b6xxxxxxxxxxxxxbaaba.xa5xxxxxxxxxxxxxxxf"  
-d "@contacts.json"  
-X POST  
In the request, "@contacts.json" contains the sample input data.  
Sample Input   
{  
"contactsList": \[  
{  
"emailAddress": "bella@example.com",  
"phoneNumber": "+1234567890",  
"firstName": "bella",  
"lastName": "steve",  
"variableOne": "variable1",  
"variableTwo": "variable2",  
"variableThree": "variable3",  
"variableFour": "variable4",  
"variableFive": "variable5",  
"variableSix": "variable6"  
},  
{  
"emailAddress": "john@example.com",  
"phoneNumber": "+1234567890",  
"firstName": "John",  
"lastName": "steve"  
}  
\]  
}  

## HTTPS Status Codes

|-------------|---------------------------------|--------------------------------------------------------------------------------------------------------------------------------|
| HTTP Status | Message                         | Explanation                                                                                                                    |
| 200 OK      |                                 | If you receive this status, it means the API trigger is successful.                                                            |
| 530         | ACCESS_RESTRICTED               | The distribution is not in trigger state. Verify the API Request URL or create a new distribution with a trigger-based medium. |
| 530         | NEED_RECIPIENTS                 | The contact is empty or if it has an invalid SMS address.                                                                      |
| 400         | INVALID_REQUEST_METHOD          | You have specified an invalid HTTP method to access the API URL. Specify a valid request method.                               |
| 401         | OAUTH_SCOPE_MISMATCH            | Client does not have the required scope. Create a new client with a valid scope.                                               |
| 530         | DISTRIBUTION_DISABLED           | The provided triggered invitation is disabled.                                                                                 |
| 530         | INVITATION_LIMIT_REACHED        | You have exhausted the invitation count limit for the Trigger Expiry.                                                          |
| 530         | DAILY_EINVITE_LIMIT_REACHED     | You have exhausted your daily invite limit.                                                                                    |
| 530         | EINVITE_BOUNCE_RATE_EXCEEDED    | You have exhausted your account bounce rate limit.                                                                             |
| 530         | EINVITE_COMPLAINT_RATE_EXCEEDED | You have exhausted your account complaint rate limit.                                                                          |

## Points To Note

1. **Revoking Refresh Token** :You should use your domain-specific Zoho Accounts URL and send a revoke token request in order to revoke the refresh token.[Learn more](https://www.zoho.com/accounts/protocol/oauth/revoke-refresh-token.html).  
2. **Token Validity** : There are limits regarding how many tokens can be stored and how many requests can be sent at a time. [Learn more](https://www.zoho.com/accounts/protocol/oauth/token-limits.html).  
3. The **API limit** on total requests for a distribution per minute is **60** .  

<br />

