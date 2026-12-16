# Create an Email Invitation Trigger Using Pipedream

## Overview

Pipedream is a powerful tool that connects different applications and automates their workflows. The Zoho Survey and Pipedream integration can help you send timely survey emails or set automated workflows based on the actions performed in your configured business application.  

### How does this work?

Whenever an action configured in Pipedream is performed, an email trigger from Zoho Survey will be initiated.  
The action can be anything like account creation, cart abandonment, canceled orders, and similar actions performed in your application. To achieve this, you need to configure this action in Pipedream and set the trigger.  
Email triggers are emails that are sent automatically when a configured action is performed successfully. For example, you can send a survey email using this trigger to get feedback from users.  
Let's see how this works with a Shopify example.  

### Use case

Consider you are a business owner who runs a business with Shopify, and you want to know why customers are abandoning their carts or canceling their orders. To know that, you can send a survey to each customer and gather their feedback. However, tracking them and sending surveys might seem tedious. You can automate this process by integrating Pipedream with Zoho Survey. Here, Pipedream displays a list of events from the Shopify application that are applicable for initiating triggers. You can configure the desired event with Zoho Survey to send survey emails. When the event is completed, survey emails are sent automatically.  

### Creating an email invitation on Zoho Survey

1. Select the required survey and click the **Builder** option from the left pane.   
2. Go to the **Publish** tab.  
3. Select the required collector or click **Add New Collector.**   
4. For a new collector, under Email Invites by Zoho Survey, click **Create** , then select the Create Email option to begin composing your invitation.  
5. For an existing collector, click **Create Email** to begin composing your invitation. Click **Next** .  
6. Enter the sender information and click **Next** .  
7. On the **Send To screen** , select **Contacts based on triggers** .  
8. Enter the trigger name.  
9. Click **Create** .  

The template for your email invitation trigger has now been created. Open Pipedream to continue the rest of the configuration.  

### Creating an email trigger on Pipedream

To create email triggers for the events performed in Shopify using Pipedream:  

1. Log in to your **Pipedream** account.  
2. Click **New Project** in the top-right corner. ![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e63cb618c3b5f69e79d7d3e02b0058d45827b09c635013ff8dec9a33ea908300547952b289804127309608d037519611d?inline=true)

<!-- -->

1. Click on **Create a new project** , give it a suitable name, and click **Create** .  

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573ee482267e7c44b5430a8bf5d6ffc7daead907f7f6df9733c7ff78d20200902e0c65e603bb5c316bd0754d86013035935c?inline=true)

1. The created project will be displayed on the dashboard. Choose the project and click **New** .  

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e5bd880bdf13b339879da79deb97bdc06f0dbdd91ebcc2c22694ad85f8b5bd96d6891ac73e9820d8c794d692459b639e4?inline=true)

1. Select **Workflow** from the dropdown and click **Create Workflow** .  

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e5dd8f62563cde7bd08769300efe7f57dfd869bb999643949a899447e92b172e3f2750621a1f598956b75662f3283053b?inline=true)

1. Click **Add Trigger** and choose **Shopify** .  
2. Upon choosing Shopify, a list of applicable triggers will be displayed.  

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e3bfb30a3363ae3a1a0406b9c68ae2f317d9f9be04a95e20e0203483531ac5f542b0795eff05d19128b7beb565edd6b5c?inline=true)

1. In this example, let's choose **New Order Created (Instant).** When a new order is created, an email trigger will be initiated, and the survey emails will be sent based on the trigger.  
2. From the right pane, connect your Shopify account and click **Configure to save** .  
3. Enter the details like Shop ID, Admin API Access tokens, and other data in the optional fields, and click **Save** .  

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573ef2939df0adf531fc1c8d27738afe0f0c26eea769a7b649bf7d5da68b8c4f9c387682996c744b8ecbc0b36cfa96c904ea?inline=true)

1. To add Zoho Survey to this, click the **plus icon (+).**   

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e4d3260eb50ffbf8cce48cfdf3a6dc08a0dc8f225abf02069528e18bbcb8a708c81ec67b017dbec50b3d6649ac50e977e?inline=true)

1. Choose Zoho Survey from the dropdown and click **Send Email Invitation.**   

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e75b0601d4390ebd3a0701105c05ce349b7d963d80a9952189255a2919c1fc82ba4d73becf5d84062908e086b40e215b5?inline=true)

1. Provide your Zoho Survey account details in the right pane.  

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e1d4609dcdce0133e04325bc09ca488e696efdeb0afad08777188fb90aa4a9821b550e3d9c15bc22ea4495d314ca56726?inline=true)

1. Once all the necessary information is given, click **Configure to test** .  

Test the application to see if the workflow is working correctly. After successful testing, click **Deploy** to deploy the workflow.  

### **How to manage a triggered invitation**

1. Select the survey. Go to the **Publish** tab.  
2. Select the collector created for Private audience by Zoho Survey.  
3. To view a triggered invitation, click **View** .  

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573ea06928c9e96e96999d469fb3b306a4999eb855aa1a3b00fd68060f8021410111fb885f0c94e6aefc8d392d90e0107856?inline=true)   

1. To edit a triggered invitation, click ![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e12c1ef955306dc69ac8b644f88e0690e058a01875b359c154d96692ee5fee0c5be5c566f74e7439f6feace9ad6fd7f27?inline=true), then select **Edit** .  

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e1e3a9859c2671f675049b6fa11274749aaff6b6b2234af2bd09efe5ef23b20de4aeee5c037727cf235345de8df5ef18d?inline=true)

1. To disable a triggered invitation, click ![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e1969d58052ef1da9bf580a1d915cd7562a7f925d8469bd3cf511bd735d7fc9bce2b1fa829ce070f05d5a7da13028a2c3?inline=true), select **Disable** , and confirm the selection by clicking **Yes, Disable.**   

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e34c8144032030a7e64dc58806db3fef257c30cf523a2e526b4e2921b21d91c3817fde6f53b44642766c9fbf3b22b49cf?inline=true)  
![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e0ff9939389623405f4eda222f641ced2454a09eec421a96b7d2984d131ee6b744b9b18ec4836e250712cd9b8da16b13e?inline=true)

1. To enable a triggered invitation, click ![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e8952e9f510cdc8d37366a79e8e36ac9ac736e29ab1e9c2747a46f302e31fd168bc9e57baedb5cb4ac9a5d70a340f1107?inline=true), then select **Enable** .  

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e9757d85f8beb5effc7b271a343ee82397ef2df3c9345f9f66c47af7d44a83e3c323c36f2462482968c756cb73dc3caa7?inline=true)

