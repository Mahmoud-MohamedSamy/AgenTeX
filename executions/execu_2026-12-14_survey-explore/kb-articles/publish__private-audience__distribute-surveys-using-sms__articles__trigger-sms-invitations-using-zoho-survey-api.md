# Trigger SMS Invitations using Zoho Survey API

### Trigger SMS Invitations

Triggers are events that cause a certain action to happen when a pre-defined event occurs. With Zoho Survey's SMS triggers, users can send survey forms as trigger invitations.  
Users can send SMS invitations using the Zoho Survey's REST API on any application by creating an SMS distribution (Contacts based on triggers).  

### Use cases

**Hotel customer feedback**   
Suppose you are a restaurateur who wishes to know the customer feedback. Once the customer pays the bill you can send a survey to the customer's phone number via SMS to collect a review.  
**E-Commerce survey**   
You can send an SMS to your customers after product delivery to verify the purchase as well as collect their feedback from your e-commerce system.  

### Terminologies:

1. **OAuth** - An industry-standard protocol that provides secure access to protected resources without giving away the user's password.  
2. **Client** - An application that sends requests to Zoho Survey to access the triggered invitations on behalf of the end-user.  
3. **Client** **ID** - A unique identifier you receive when you register your application with Zoho.  
4. **Client** **Secret** - A unique key generated when you register your application with Zoho. This must be kept confidential.  
5. **Grant** **Token** - A temporary token used to generate the Access and Refresh tokens. Generating an organization-specific grant token is a one-time process.  
6. **Access** **Token** - A token that is sent to the Zoho Survey API to access the triggered invitations of the user. The Access token provides secure and temporary access to Zoho Survey API .Each access token will be valid only for an hour and can be used only for the set of operations that are described in the scope.  
7. **Refresh** **Token** - A token that can be used to obtain new access tokens. This token has an unlimited lifetime until it is revoked by the end-user.  
8. **API** **Rate** **Limit** -The API rate limit is the maximum number of API calls that can be simultaneously active at any given point in time.  

### Pre-requisites:

1. Valid Zoho Survey user credentials.  
2. Valid authentication token or OAuth to access Zoho Survey API.  
3. Should have configured the SMS distribution in the Zoho Survey portal.  

### How to register your application:

Enabling the API Trigger invitation begins with registering your client with the Zoho Developer Console.  

1. Register your application with Zoho's Developer console in order to generate your Client ID and Client Secret.  
2. Once the Client ID and Client Secret are generated, generate organization-specific Grant Token based on your client type using the scope "ZohoSurvey.invitation.CREATE". The Grant token is required only for specific clients like self clients and Server based applications.  
3. Copy the grant token that is generated. Learn More about generating the Client ID and Client Secret for various app types.  

### Generate access token and refresh token

Next, using the Grant token, generate an access token and refresh token with your domain-specific Zoho Accounts URL.  
![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"r-k6e0lfd4154e9e27c4ba69734606113928dc3-1ad61bf402c243c3873c9188ceb78006qhj8q3t9hnyw","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})  
The following are the various domains and their corresponding accounts URLs.  
For US: <https://accounts.zoho.com>  
For AU: <https://accounts.zoho.com.au>  
For EU: <https://accounts.zoho.eu>  
For IN: <https://accounts.zoho.in>  
For CN: <https://accounts.zoho.com.cn>  
For JP: <https://accounts.zoho.jp>  
For CA(Canada):<https://accounts.zohocloud.ca>  
For SA(Saudi Arabia): <https://accounts.zoho.sa>  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  

1. For server based applications, send an authorization request with the access type parameter value as '**offline** '. If the value is offline, you will receive a refresh token along with an access token for the first time you make the request. Once the access token expires, you can use the refresh token to regenerate them.  
2. Each access token is valid for only 1 hour and can only be used for the operations defined in the scope.  
3. To generate a new access token, use the refresh token. A refresh token does not expire. Use the refresh token to re-generate access tokens when they expire.  

### How to configure trigger SMS invitations?

Follow the steps below to configure Trigger SMS Invitations using either Zoho SMS Service or third party SMS apps.  
**Creating SMS distribution using Zoho SMS service**   

1. In the Zoho Survey portal, navigate to the **Publish** tab, then click **Create** **SMS** .  

![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"r-k6e0lfd4154e9e27c4ba69734606113928dc3-1ad61bf402c243c3873c9188ceb780063mnuuhk9et0a","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})

1. Then select **Zoho SMS Service** as the**Connection type** . Click on the **Import** **DLT** **file** button and upload your DLT file containing the custom message to be sent as SMS.   
   ![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"r-k6e0lfd4154e9e27c4ba69734606113928dc3-1ad61bf402c243c3873c9188ceb78006ja5pei6mbqtp","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})
2. Select the template you have uploaded, and click **Use This.**   
   ![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"r-k6e0lfd4154e9e27c4ba69734606113928dc3-1ad61bf402c243c3873c9188ceb78006zm9ww51wvbo7","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})
3. Select the variables you wish to replace the keys in the template.   

![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"r-k6e0lfd4154e9e27c4ba69734606113928dc3-1ad61bf402c243c3873c9188ceb78006gpxjcywhbf09","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})

1. Ensure {Surveylink} variable is added as its a mandatory variable.  
   ![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"r-k6e0lfd4154e9e27c4ba69734606113928dc3-1ad61bf402c243c3873c9188ceb78006f2mioux9rfql","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})
2. Once the variables are added click **Save** .  
   ![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"r-k6e0lfd4154e9e27c4ba69734606113928dc3-1ad61bf402c243c3873c9188ceb78006i9scybm5llqf","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})
3. Verify the template message, and then click **Next** .   
   ![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"r-k6e0lfd4154e9e27c4ba69734606113928dc3-1ad61bf402c243c3873c9188ceb78006v5lqmlhlfh1v","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})
4. Then proceed to add the contacts.  

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  
The uploaded templates have an approval period, only after which they can be sent as SMS Invites. During the approval period, they can also be rejected.  
For SMS Service, the template cannot be edited. It can only be replaced or copied from an existing template by clicking the Copy an existing template.  

### Creating SMS distribution using third-party app

1. In the Zoho Survey portal, navigate to the **Publish** tab, then click **Create** SMS**.**   

![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"r-k6e0lfd4154e9e27c4ba69734606113928dc3-1ad61bf402c243c3873c9188ceb7800611ojdnzp6pcn","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})

1. Choose the Connection type. You can choose different connections by clicking the dropdown button.  
   ![](https://desk.zoho.in/galleryDocuments/edbsnd415669e6c892aed9ebdd7338c0a247a1b84c39d58c1c3cc942ceba170e5964f62be9e5bf1d8ff9baddb17e23d287ffe4cfd0b0f0ae64df08c4be2e7dc2b6e16?inline=true)
2. Add a custom message using the rich text editor and then proceed to add the contacts by clicking **Next** .  

### How to choose contacts to send the SMS invites

1. In the **Send To** section, choose **Contacts** **based** **on** **triggers** and click **Next** .  
   ![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"r-k6e0lfd4154e9e27c4ba69734606113928dc3-30f57f43ce5849aa9ccbe11a27c6ccf78e7tqhbc57q0","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})

![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"b8bfb3afe5763571fbbcf1c6f2e53723df0bbfcf44b106e106497566bcc2878db6ce0f6c97824b718bd48e6e2ae1f0f0","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})

1. Choose the frequency of triggers as One Time Invite or Recurring Invites.  
   1. For **One Time Invites** : Choose between the following options to set the frequency  
      1. **Immediately** - The SMS invitations will be sent immediately after the trigger is configured.  

![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"73a7d5a08d5b2f2c47ac8c949448eac4f43bf382efc0f606e07ca8eece81b9f5925c69adbfd9f642cb60272bae3ab550","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})

1. **After a delay-** The trigger can be configured such that the SMS invites will be sent after a particular time interval after trigger initiation.  
   ![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"1e5919da396414a158e2a27f0f6c4c8f3ca302a2fde35ea955bb7daa3dab7cf45df40e1233a50c4ff772d02d71c7fbdb","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})
2. **At a specified date and time** - The invites can be scheduled to a specific date and time.  
   ![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"02f6ddec9b48a63c902b6ea23ccc3c9f323463d917d5dd7b56c70601b234e6f0b746d8c58e447f5f81adbeab0c894a7e","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})
3. **At scheduled time slots** - The trigger can be configured as batches at specific time intervals.  
   ![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"848a8a9b9a054bfccad96e0ab5cea3415ca649dd7a2cc3ede6525c89103169131032a9887f38d893ff0486a3b476c995","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})
1. For**Recurring Invite:** If you're choosing Recurring Invites, schedule the frequency of triggers.  
   ![](https://download-accl.zoho.in/webdownload?x-service=writer&event-id=k6e0lfd4154e9e27c4ba69734606113928dc3&x-cli-msg={"imgurl":"b282c66451c3f47405dde520a1bb41b890fba43143f520d9f18eda263c8ec503351315cd7ca475ac30a1d3e9cc3bb267","rid":"k6e0lfd4154e9e27c4ba69734606113928dc3","module":"image"})  
1. Click **Create** , the API info will be displayed on the success screen.   

![](https://desk.zoho.in/galleryDocuments/edbsnd415669e6c892aed9ebdd7338c0a247ac3e222a3563d328bfd3c66f9a5fcdca192c6fc3c296ccfb0f43ee9380c8be56bc06eea07b562237bf8217888692da56e?inline=true)

1. This can be viewed any time to check the API details under **Publish \> SMS Collector \> Triggered Invitations.**   
   ![](https://desk.zoho.in/galleryDocuments/edbsnd415669e6c892aed9ebdd7338c0a247a1c84d00bc4986c39bf74fa80a10e166bb6ebbe3308708a845e65d84f2936fc82cedf4cb7f57f1de3b349b4356ed5c73f?inline=true)
2. Copy the request URL and configure the variables as shown below:  

<br />

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  
The API information is available in the Publish \> SMS Collector \> Triggered Invitations \> View \> API  
Method POST  
Header Authorization: Zoho-oauthtoken e4af2b6xxxxxxxxxxxxxbaaba  
(key) (value)  
Content-Type: application/json   
Method POST  
Header Authorization: Zoho-oauthtoken e4af2b6xxxxxxxxxxxxxbaaba  
(key) (value)  
Content-Type: application/json   
Request Body   

### Request body:

|---------------|---------------|------------------------------------------------------------|
| **Parameter** | **Data type** | **Description**                                            |
| EmailAddress  | string        | Specify the SMS address of the contact                     |
| phoneNumber\* | string        | Specify the phone number of the contact.                   |
| firstName     | string        | Specify the first name of the contact.                     |
| lastName      | string        | Specify the last name of the contact.                      |
| variableOne   | string        | You can add this variable field to collect additional data |
| variableTwo   | string        | You can add this variable field to collect additional data |
| variableThree | string        | You can add this variable field to collect additional data |
| variableFour  | string        | You can add this variable field to collect additional data |
| variableFive  | string        | You can add this variable field to collect additional data |
| variableSix   | string        | You can add this variable field to collect additional data |

\* Required fields  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note: You can add multiple contacts per POST request.  
**Sample request**   
Refer to the Sample request below to use the curl command for executing the API:  
curl "<https://survey.zoho.in/api/v1/external-private/portals/60025974722/departments/djZ1qx/surveys/173695000000237177/collectors/173695000000317088/distributions/173695000000314041/sms/sendinvitation">  
-H "Authorization: Zoho-oauthtoken 1000.e4af2b6xxxxxxxxxxxxxbaaba.xa5xxxxxxxxxxxxxxxf"  
-d "@contacts.json"  
-X POST  
In the request, "@contacts.json" contains the sample input data.  
Sample Input   
{  
"contactsList": \[  
{  
"emailAddress": "[bella@example.com](mailto:bella@example.com)",  
"phoneNumber": "+1234567890",  
"firstName": "Bella",  
"lastName": "Steve",  
"variableOne": "variable1",  
"variableTwo": "variable2",  
"variableThree": "variable3",  
"variableFour": "variable4",  
"variableFive": "variable5",  
"variableSix": "variable6"  
},  
{  
"emailAddress": "[john@example.com](mailto:john@example.com)",  
"phoneNumber": "+1234567890",  
"firstName": "John",  
"lastName": "Steve"  
}  
\]  
}

### **HTTPS status codes**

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

<br />

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)

### Points to note

**Revoking Refresh Token:** You should use your domain-specific Zoho Accounts URL and send a revoke token request in order to revoke the refresh token. [Learn more](https://www.zoho.com/accounts/protocol/oauth/revoke-refresh-token.html).  
**Token Validity:** There are limits regarding how many tokens can be stored and how many requests can be sent at a time. [Learn more](https://www.zoho.com/accounts/protocol/oauth/token-limits.html).  
The API limit on total requests for a distribution per minute is 60.

