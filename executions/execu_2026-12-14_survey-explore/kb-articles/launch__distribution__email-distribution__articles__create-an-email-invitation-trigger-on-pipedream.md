# Create an Email Invitation Trigger on Pipedream

<br />

Pipedream is a powerful tool that connects different applications and automates their workflows. The Zoho Survey and Pipedream integration can help you send timely survey emails or set automated workflows based on the actions performed in your configured business application.

## How does this work?

Whenever an action configured in Pipedream is performed, an email trigger from Zoho Survey will be initiated.

The action can be anything like account creation, cart abandonment, canceled orders, and similar actions performed in your application. To achieve this, you need to configure this action in Pipedream and set the trigger.

Email triggers are emails that are sent automatically when a configured action is performed successfully. For example, you can send a survey email using this trigger to get feedback from users.

Let's see how this works with a Shopify example.

## Use case

Consider you are a business owner who runs a business with Shopify, and you want to know why customers are abandoning their carts or canceling their orders. To know that, you can send a survey to each customer and gather their feedback. However, tracking them and sending surveys might seem tedious. You can automate this process by integrating Pipedream with Zoho Survey. Here, Pipedream displays a list of events from the Shopify application that are applicable for initiating triggers. You can configure the desired event with Zoho Survey to send survey emails. When the event is completed, survey emails are sent automatically.

## Creating an email invitation on Zoho Survey

1. Go to the Launch tab.

<!-- -->

2. Select Email from the left pane under Distribution.

<!-- -->

3. Click Create New.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57131c6f313139fe83daedb9bd0307622910ed39012f461d20d588b0ceda8a25be0fbe4815cc8135b1084c5d6adc99941c?inline=true)pipedream_integration

<br />

4. Click Create Email and customize your email's subject and [message](https://help.zoho.com/portal/en/kb/survey/launch/distribution/email-distribution/articles/email-distribution#To_customize_the_colors_of_the_email_invite).

<!-- -->

5. Navigate to Send To \> Contacts based on triggers.

<!-- -->

6. Enter the trigger name.

<!-- -->

7. Click Create.

The template for your email invitation trigger has now been created. Open Pipedream to continue the rest of the configuration.

## Creating an email trigger on Pipedream

To create email triggers for the events performed in Shopify using Pipedream:

1. Log in to your Pipedream account.

2. Click on New Project in the top-right corner.

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b575cb0ce4a15e4ca1538ec47165f5ff415be252ff50a14a2f382ca59e6364922170cd887d191a4e0469f3d2fa7a62a2ced?inline=true)  

3. Click on Create a new project, give it a suitable name, and click Create.  

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b574eda766a8405abac484c386ff283ff7b1675d48c7ad54815cceeccd1fc95b63e3e9c37a3aebb97dff6c8d928b23ee801?inline=true)  

4. The created project will be displayed in the dashboard. Choose the project and click New.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57c5ee9cd1cc4a98cb16e1a8c389b4b7eac45c9b1c6b241ef10155dbab8a64c8e99be3f7b76a5d4cde6d36a2f569377e72?inline=true)

<br />

5. Select Workflow from the dropdown and click Create Workflow.

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b573fa9a8ee529619689426969ef4575b2e34b0bdcc11a9b26042956ed778a8c877a598286021fe77b4fe557b4d5914754d?inline=true)  

6. Click Add Trigger and choose Shopify.

7. Upon choosing Shopify, a list of applicable triggers will be displayed.

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5759043f9b06dd16e4b41765aec5a3b8a9b61eddcdd1ee74d9fe1d9a1547220b91f6030ab9e2daf3dac36177b249f18865?inline=true)

8. In this example, let's choose New Order Created (Instant). When a new order is created, an email trigger will be initiated, and the survey emails will be sent based on the trigger.

9. From the right pane, connect your Shopify account and click Configure to save.

10. Enter the details like Shop ID, Admin API Access tokens, and other data in the optional fields, and click Save.

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b571e7ccbcd8911a03a31792571ef08d4ffdd900bf066b30fc88417f0ba3663230f630a2ddd8566e15de16d2ab3266e27aa?inline=true)

11. To add Zoho Survey to this, click on the plus icon (+).

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57363d5afa4d541fecfebbc12e14b50f1dccf4ad7f35573cec94f1c9bacde311f73f6ec4415aa24c779ea7f5c34cb74f66?inline=true)

12. Choose Zoho Survey from the dropdown and click Send Email Invitation.

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b578c4c1f064fb9c5749c49b1aa5816199dbbb4ed6e6c1189ebd1f32b539304f5a2df32f10fba6ccd107db7cfbd345917a6?inline=true)

13. Provide your Zoho Survey account details in the right pane.

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b573a292b3294412535aacf1cf3a84210ba54cc0c8f10adb9f04c94f8583de192417426a054bbb4dd8093972f82129feed9?inline=true)

14. Once all the necessary information is given, click Configure to test.

Test the application to see if the workflow is working correctly. After successful testing, click Deploy to deploy the workflow.

## Managing a triggered invitation

1. Go to Launch.

<!-- -->

2. Select Email from the left pane under Distribution.

<!-- -->

3. Under Overview, select Triggered Invitations.

<!-- -->

4. To view a triggered invitation, click View.

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57a75d3de48e4bf4f680c58c213e0e6fbfe48a1596d1499b0301f99b2dd8f8ad8db123ce785d7dc697a33abbfaadfe287d?inline=true)

5. To edit a triggered invitation, click ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5730baad78571ebda7603487a2c7aebdf849af16ae89e8f2bc220d69daf2c9fea2ca6b8a157e4890ed2e52663577360bf6?inline=true).

<!-- -->

1. Click Edit.

<!-- -->

6. To disable a triggered invitation, click on ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b575f3f8ea96327d9823d049c16a823f844c2ecce7aed0b5d0d7999e48481566a8d06a62ee7abd6dd6c49315138f988935e?inline=true).

<!-- -->

1. Click Disable.

<!-- -->

7. To enable a triggered invitation, click on ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5725a05c7c56e9a6b828e65aac0964086d4dfc7968373559a915f62942b86ec5a07526a3fca32cfb8799787e976d76470c?inline=true).

<!-- -->

1. Click Enable.

