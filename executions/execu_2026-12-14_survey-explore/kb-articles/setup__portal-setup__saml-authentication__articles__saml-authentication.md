# SAML Authentication

Security Assertion Markup Language (SAML) is a mechanism that facilitates the exchange of authorized and authenticated data across applications. It is specifically designed to facilitate communication between an **identity provider** (IdP) like OneLogin, Microsoft Azure AD, Okta, or Auth0 and a **service provider** like Zoho Survey.  
Administrators can configure SAML-based single sign-on (SSO) for end users, so they can access your shared survey reports without being prompted to enter separate login credentials.  
In SAML single sign-on authentication, an identity provider and a service provider---in this example, Okta and Zoho Survey---are involved. Once SAML is enabled, your identity provider (IdP) handles authentication and end-user management. When a user tries to access Zoho Survey's reports, they will be sent to your identity provider to complete the authentication process. After verifying the end user's identity, the identity provider creates an authentication assertion to show that the user has been verified. The end user is seamlessly signed in and sent back to your authenticated survey report upon getting the claim. Your end-user credentials are safe behind your company's firewall boundaries thanks to SAML, which acts as a single point of authentication with your trusted identity provider.  
If a company establishes a SAML-based SSO, the identity provider handles authentication for viewing the shared reports. Given the prevalence of working with diverse cloud-based apps and services in business processes, implementing SAML-based SSO simplifies user access to multiple applications using the same login credentials. This streamlines access to different systems, enhancing overall security.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b571076d65a9289fbff2680b62090518f84ea018cc8d9bf8f4c59712c82843c6d18d5caa328f2c2b5eabebba5f09ed925a1?inline=true)  

### **Use Case:**

As a Marketing manager at Zylker Corp, you are planning to share specific survey reports in Zoho Survey with individuals outside your organization. Since security and ease of access are of priority here, you are integrating one of the best identity providers, Okta with Zoho Survey as the service provider through SAML for individuals to access the shared reports in Zoho Survey. This integration establishes a Single Sign-On (SSO) mechanism, allowing effortless access to Zoho Survey's shared reports via Okta authentication, simplifying the login process for individuals outside your organization.

### **To enable SSO in your Zoho Survey application:**

1. Click **Manage Portal** in the user info widget.

<!-- -->

2. Click **Configure** in the *SAML Authentication* section.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57b94c21416fc062e88e96beee7c4e81a230a4aca7379b080f7f909ad54ce785e29920536f92513d3989ddd5262b9064a8?inline=true)

<!-- -->

3. In the *SAML Authentication - Add Configuration* screen, enter the name of the configuration.

<!-- -->

4. Under *Identity Provider Details* , enter the Remote Login URL and Remote Logout URL, and Public Key of the Identity Provider.

<!-- -->

5. To upload the Public Key, click on **Browse** .

<!-- -->

6. Click **Add** .

### **To copy the SAML Response URL:**

1. Click **Manage Portal** in the user info widget.

<!-- -->

2. Click **Configure** in the *SAML Authentication* section.

<!-- -->

3. In the *SAML Authentication - Add Configuration* screen, click Copy next to the *SAML Response URL* .

### **To set up SSO for your Zoho Survey resources:**

### [**Okta**](https://developer.okta.com/standards/SAML/setting_up_a_saml_application_in_okta#setting-up-a-saml-application-in-okta)

Okta is an identity management platform that can be configured to provide Single Sign-On (SSO) functionality for your Zoho Survey resources. With this configuration, users can seamlessly access both Okta and Zoho Survey resources using a single set of login credentials.

**To set up SSO for your Zoho Survey resources using Okta:**

1. Log in to your **Okta** resources with **administrative** privileges.

<!-- -->

2. Click the **Applications** tab.

<!-- -->

3. Click **Add Application** and then click **Create New App** .

<!-- -->

4. On the pop-up window, select the **SAML 2.0** option and then click **Create** .

<!-- -->

5. In the **General Settings** page, provide a **name** for the application. For example, Zoho Survey.

<!-- -->

6. Click **Next** to continue.

<!-- -->

7. In the **Configure SAML** page, do the following:

* **Single sign on URL** - Paste the value for **SAML Response URL** from the SAML screen in Zoho Survey.

<!-- -->

* **Audience URI (SP Entity ID)** - Paste the value for **Entity ID** from the SAML screen in Zoho Survey.

<!-- -->

* **Name ID format** - Specify as **EmailAddress** .

8. Click **Next** to continue.

<!-- -->

9. Click **Finish** . The **Sign On** section of your newly created application appears.

<!-- -->

10. Click **View Setup Instructions** on the *Sign On* tab. It opens a new window to the IdP settings.

<!-- -->

11. On the **IdP Settings** window, do the following:

* Copy the **Identity Provider Single Sign-On URL** and paste it into the **Remote Login URL** field in Zoho Survey SAML page.

<!-- -->

* Copy the **Identity Provider Issuer** and paste it into the **Remote Logout URL** field in Zoho Survey SAML page.

<!-- -->

* Copy the **Identity Provider Single Sign-On URL** and paste it into the **Reset Password URL** field in Zoho Survey SAML page.

<!-- -->

* Copy the **X.509 Certificate** and save it to a **.txt** file or download the certificate. Then upload the file into the **Public Key** field in Zoho Survey SAML page.

12. Click **Save** .

<!-- -->

13. Now you must **select the users** to whom you wish to give access to the SAML-enabled Survey. To do this:

* Click the **Applications** tab and select your newly created application on Okta.

<!-- -->

* Click on the **Assignments** section of the application.

<!-- -->

* Click **Assign** and then select **Assign to People** .

<!-- -->

* In the pop-up window, type your **username** into the search box and then click **Assign** next to your username.  
  Repeat this step to add more users.

14. Click **Done** to exit the assignment wizard.

### [**OneLogin**](https://onelogin.service-now.com/support?id=kb_article&sys_id=93f95543db109700d5505eea4b96198f)

OneLogin is an identity management and Single Sign-On (SSO) solution that can be configured to provide seamless access to your Zoho Survey resources. By integrating OneLogin as the Identity Provider (IdP) with Zoho Survey resources as the Service Provider (SP) using SAML, users can securely log in to the resources with a single set of credentials.

1. Log in to your **OneLogin** resources.

<!-- -->

2. Go to **Apps** \> **Add Apps** in the OneLogin administrator dashboard.

<!-- -->

3. Search for '**SAML Test Connector (IDP) SAML 2.0** ' and select the first result from the search results.

<!-- -->

4. When the *Configuration* tab appears, provide a **name** for the application. For example, Zoho Survey.

<!-- -->

5. Click **Save** .  
   Now, additional tabs appear, and you land on the **Info** tab.

<!-- -->

6. Click the **Configuration** tab and enter the following details:

* **Recipient** - Paste the value for Entity IDthat you copied from the SAML screen in Zoho Survey.

<!-- -->

* **ACS (Consumer) URL Validator** - Paste the value of **SAML Response URL** here as well.

<!-- -->

* **ACS (Consumer) URL** - Paste the value of **SAML Response URL** here as well.

7. Once done, click the **SSO** tab and do the following:

* Copy the **SAML 2.0 Endpoint (HTTP) URL** and paste it into the **Remote Login URL** field in Zoho Survey SAML page.

<!-- -->

* Copy the **SLO Endpoint (HTTP) URL** and paste it into the **Remote Logout URL** field in Zoho Survey SAML page.

<!-- -->

* In the **X.509 Certificate** field, click **View Details** and save the contents or download the certificate. Then upload the file into the **Public Key** field in Zoho Survey SAML page.

8. Now you must **select the users** to whom you wish to give access to the SAML-enabled survey. To do this:  
   Click the **Users** tab and then select the required userto add the app to individual user resources.

<!-- -->

9. Click **Save** .

### [**Auth0**](https://auth0.com/docs/protocols/saml/saml-idp-generic#2-configure-auth0-as-idp)

Auth0 is an identity management platform that can be configured to provide Single Sign-On (SSO) functionality for your Zoho Survey resources. To configure Auth0 for SSO with Zoho Survey resources, you will need to follow the below-given steps. This involves setting up a connection between Auth0 and Zoho Survey resources, configuring the necessary SSO settings, and mapping user attributes between the two systems.

1. Log in to your **Auth0** resources.

<!-- -->

2. Go to **Dashboard** \> **Applications** .

<!-- -->

3. Click the **+ CREATE APPLICATION** button on the right.

<!-- -->

4. In the *Name* field, enter a name for the application. For example, Zoho Survey.

<!-- -->

5. Select the type of **Application** you want to create.

<!-- -->

6. Click **Save** .

<!-- -->

7. Go back to **Dashboard** \> **Applications** .

<!-- -->

8. Find the application you just created in **Step 4** , and click the **Gear** icon corresponding to it.

<!-- -->

9. Scroll down and click on the **Advanced Settings** link.

<!-- -->

10. In the expanded window, click the **Download Certificate** button under the *Certificates* section.  
    The downloaded certificate will be a **.pem** file.

<!-- -->

11. Now scroll backup and click on the **Addons** tab. Then enable the **SAML2 WEB APP** option. You will see a screen asking you to provide additional configuration information.

<!-- -->

12. On the *Settings* section of the screen, enter the following details:

* **Application Callback URL** - Paste the value for **SAML Response URL** that you copied from the SAML screen in Zoho Survey.

<!-- -->

* **Settings** - Paste the below SAML configuration into this field.

  {

  "mappings": {

  "email": "<http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress",>

  "given_name": "User.FirstName",

  "family_name": "User.LastName"

  },

  "createUpnClaim": false,

  "passthroughClaimsWithNoMapping": false,

  "mapUnknownClaimsAsIs": false,

  "mapIdentities": false,

  "nameIdentifierFormat": "urn:oasis:names:tc:SAML:2.0:nameid-format:emailAddress",

  "nameIdentifierProbes": \[

  "<http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress">

  \]

  }  

<!-- -->

* Click **Save** .

13. In the *Addon SAML2 Web App* popup, click the **Usage** tab and do the following:

* Copy the **Identity Provider Login URL** and paste it into the **Remote Login URL** .

<!-- -->

* Enter[**https://your_auth0_domain/v2/logout**](https://your_auth0_domain/v2/logout) in the **Remote Logout URL** field. Replace YOUR_AUTH0_DOMAIN with your actual Auth0 domain.

<!-- -->

* Upload the **certificate** you saved in **Step 10** into the **Public Key** field in Zoho Survey SAML page.

14. When done, click **Save** in Zoho Survey.

### **Microsoft Azure AD**

Microsoft Azure Active Directory (Azure AD) is a cloud-based identity and access management service provided by Microsoft. It can be configured to provide Single Sign-On (SSO) functionality for your Zoho Survey resources.

To configure Azure AD for SSO with Zoho Survey resources, you will need to follow specific steps. This involves setting up an Enterprise Application in Azure AD, configuring the necessary SSO settings, and mapping user attributes between Azure AD and Zoho Survey resources.

1. Sign in to your **Azure AD portal** with administrator resources.

<!-- -->

2. In the *Azure* portal, go to **Manage Microsoft Entra ID** and click **View** .

<!-- -->

3. On the left navigation pane, select **Enterprise Applications** and then **All Applications** .

<!-- -->

4. Click the **New Application** button.

<!-- -->

5. In the search box, type **SAML SSO** , select **Confluence SAML SSO by Microsoft** from the result panel then click **Add** to add the application to your portal.

<!-- -->

6. Navigate back to **Enterprise Applications** and then click **Confluence SAML SSO by Microsoft** app.

<!-- -->

7. Click **Single sign-on** and then choose **SAML** for *Mode.*

<!-- -->

8. On the *Set up Single Sign-On with SAML* page, click the **Edit** icon to open **Basic SAML Configuration** dialog.

<!-- -->

9. On the *Basic SAML Configuration* section, do the following:

<!-- -->

1. <br />

   In the *Identifier* text box, enter the Entity ID from Zoho Survey  
   ![](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png)**++Note++:** If the IdP doesn't support a duplicate **Identifier** , you can edit the Entity ID field in Zoho Survey to select the alternative and enter the same.

   <br />

<!-- -->

2. In the *Reply URL and Sign-on UR* text box, paste the value for **SAML Response URL** that you copied from the SAML screen in Zoho Survey.

<!-- -->

3. **Check** the radio boxes for the entered values.

<!-- -->

4. Click **Save** at the top of the page.

<!-- -->

10. On the *Set up Single Sign-On with SAML* page, click the **Edit** button to open **User Attributes \& Claims** dialog.

<!-- -->

11. In the **User Attributes section** on the *User Attributes \& Claims* dialog, do the following:

<!-- -->

1. Click the **Edit** icon to open the **Manage user claims** dialog.

<!-- -->

2. From the *Source attribute* list, select the attribute value [**user.mail**](http://user.mail/).

<!-- -->

3. Click **Save** .

<!-- -->

12. Go to the *SAML Signing Certificate* menu and do the following:

<!-- -->

1. In the *Signing Option* drop-down list, choose **Sign SAML response** .  
   This enables Azure AD to sign the SAML response with the X.509 certificate of the application.

<!-- -->

2. Click **Save** to apply the new SAML signing certificate settings.

<!-- -->

3. **Download** the certificate by clicking **Certificate (PEM)** .

<!-- -->

13. Go to *Set up Confluence SAML SSO by Microsoft* menu and do the following:

<!-- -->

1. Copy the **Login URL** and paste it into the **Remote Login URL** field in Zoho Survey SAML page.

<!-- -->

2. Copy the **Logout URL** and paste it into the **Remote Logout URL** field in Zoho Survey SAML page.

<!-- -->

3. Upload the **certificate** you saved in Step 12 into the **Public Key** field in Zoho Survey SAML page.

<!-- -->

14. Click **Save** .

### **Access:**

SAML feature is available exclusively in the Enterprise plan of Zoho Survey

