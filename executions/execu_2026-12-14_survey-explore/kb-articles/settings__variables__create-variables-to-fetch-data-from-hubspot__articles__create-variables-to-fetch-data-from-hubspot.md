# Create Variables to Fetch Data from HubSpot

## Overview

Create variables as text, email, number, date or choice to fetch data from HubSpot into your survey. Use these variables to prefill survey fields, apply logic, filter reports and send data back to HubSpot.  

### Pre-requisites:

Integrate Zoho Survey with HubSpot.  
<https://help.zoho.com/portal/en/kb/survey/hub/integrations/hubspot/articles/hubspot-13-5-2025>   

### How to create variables to fetch data from HubSpot:

1. Select the survey and go to **Builder \> Settings \> Variables.**   

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e79791d5b2fb51708de3a2267f9a7022e47705bdb5133f363318c6b473f7244eb5ddd370599de2608d1bd53e6dd4fe201e9f?inline=true)

1. Click **Create Variable** .  
2. Select source as **HubSpot** . Click **Next** .  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797358c0ac5ad082558f508e596156d5ede43004f236c7fc3fcefe25aa9e1a3225f353bf2331c6013d38003f2bdad2d12f1?inline=true)

1. Select the **Environment** and **Module** to create the variables.  

<br />

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7970f14773dd2d0db9ce63e87820eca696d69ac009abf374eb127355bf5f1bef0460c650f63d3279b17e30e464b607d02b5?inline=true)

1. Select all the required HubSpot fields to create variables and click **Next** . Use **All fields** to select all HubSpot fields.  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7974de3444834d9a74ae991bf2c6e81acf9fd61b41a02b4eb60bde1f6043ccb759ece0aae4af09e5d5ef7591f5b06e2a9bf?inline=true)

1. The Labels are prepopulated from HubSpot and can be modified as required.  

![Alert](https://static.zohocdn.com/zoho-desk-editor/static/images/exclamation.png/)  
Note: To capture the selected fields, send the survey by adding the **hs_companies** parameter with the HubSpot's unique record ID.

1. You can rename the options for choice fields, modify privacy settings or remove variables as required.
2. To add HubSpot fields, click **Add variable** .   

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7974fb03f631c384cccfbd88a4991941f9ab5863f5061f567a1a4903c80ee35a2bc8753cfb5caf22dbbceeffc73c6ad0cde?inline=true)

1. Click **Save** .  

![Alert](https://static.zohocdn.com/zoho-desk-editor/static/images/exclamation.png/)  
Note:   
To capture the selected fields, create a Email Invites by Other Service collector and send your survey through HubSpot.  

### How to add a new variable to the HubSpot parameter fields:

1. Select the survey and go to **Builder \> Settings \> Variables** .  
2. To add a new variable to an existing configuration, click the **Edit** icon next to the existing HubSpot configuration.  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7975f989274d88a67d548de8a9d3dabd99b909cf8ba68431590069e63df65f42eb002552f7e0c6111a56c84383d22c6ef7a?inline=true)

1. Click **Add Variable** .  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7976445cb6fae8b06c6e48194ce41f51a6e683f0667b10e94f0019fd971eaa3737818c1def071f966d248831a6b6ac41003?inline=true)

1. Enter the details for the following fields:  
   1. **Variable Name** : Enter the name of the variable. Variable names can't contain spaces. Use only letters (A--Z, a--z), numbers (0--9), periods (.), underscores (_), and hyphens (-).  
   2. **Label** : Enter a description for the variable. This variable label will be used throughout the survey to reference the variable.  
   3. **Type** : Select the data format of the variables.  
2. Click **Save** .  

### How to edit variable configuration for HubSpot:

Add, delete or modify the variables to update the configuration when the data you pass changes. Rename the variable names, modify the labels as per latest requirements, mark variables as ePHI, or encrypt answers to mask information sent via HubSpot.  

1. Select the survey and go to **Builder \> Settings \> Variables.**   
2. To edit the existing configuration, click the **Edit** icon next to the existing HubSpot configuration.  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7970aea01953cb7b34c99a776f92cf88d5535b11391fba962b214e5304e5e3944ef91906b63dbbed038510f2899522e2b56?inline=true)

1. Modify the variable names or labels as required. You can also [encrypt variables](https://help.zoho.com/portal/en/kb/survey/settings/variables/encrypt-parameter-values/articles/encrypt-parameter-values) or [mark as Health Information](https://help.zoho.com/portal/en/kb/survey/settings/variables/mark-variables-as-health-information-ephi/articles/mark-variables-as-health-information-ephi).   

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797267cd8a438d860ae2060fea111781efe4accd64bfaf725024fd2cafc466d579bc7a9261f9ea2619a6e5db6e5d4bcb500?inline=true)

1. Click **Save** .  

### How to edit choice labels for variables for HubSpot:

Modify choice labels for HubSpot variables so the choices available for the respondents is easier to understand the field without changing the values stored in HubSpot.   

1. Select the survey and go to **Builder \> Settings \> Variables** .  
2. Click the **Edit** icon next to the existing HubSpot configuration.  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797d9c4531e12d5f5759753a7757833d7df0de0d0061f807e04b07e8fb59504f4852578bd9035c0ea6914dac3d9bc97f0b1?inline=true)

1. Click the Options menu (![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797718140ab8f42a8c1fa6216e5a518999bbd723e401e08f952daf7a409eb69b2ded4ee7a0e2b8e2c15b178a7c2f13c3cdc?inline=true)) and search for the required choice to modify.  
2. Click the Edit icon (![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797451d90d8bde7fb1924cb40a63b0e49618274aefaf22d910b0dddcb77615b068a9d084808c2ade993b5ea57c288dec4b8?inline=true)) and edit the label.   

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797b06fe26762e4865fbd9690a946989c60914ae932056ccdaf0ccde2e400a2771f0a81e8e1486461e546b2176ca5b36003?inline=true)

1. Once edited, click **Done** and **Save** .   

### How to remove variables from HubSpot parameter fields:

Modify HubSpot variable configuration at any point to reflect the latest list of data that is being sent to the survey via variables. You can add or remove variables from the configuration to enable information transfer to the survey.  

1. Select the survey and go to **Builder \> Settings \> Variables** .   
2. Click on the **Edit** icon (![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e79727d1425c37dc098aea37cd46d9e8d3dcc5c6c35424b990fb7aa2c0cd3e64a7f1c7ac826156d520d9aceba9a01cf53df2?inline=true)) next to HubSpot.  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797561c99dc66b563cb5e1173941370ba372d8c01f8176bb39741aa5670abbb77cb92ebdfa8b1140c9a2df6ddebc20943c9?inline=true)

1. Click the **More** options icon (![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7974da02faecb0f66b85d8982ba4996cfa9ff972cbe8a63a2b5a95e6c1ac0d2ba156be1ed8316b82f48b07d47206872c535?inline=true)) next to the variable to be deleted, and click **Delete** .  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e79737c353ad737e9d7c51d905db5b5590fd961788bc162103fafba1d3e2298ce3e0beffe7c933e6b7c59fc6520101cbe8c0?inline=true)

1. Click **Save** .  

### How to delete variable configuration for HubSpot parameter fields:

Delete variable configuration for HubSpot when you no longer need it. Deleting this configuration will also permanently delete all its associated variables.  

1. Select the survey and go to **Builder \> Settings \> Variables** .   
2. Click on the **Delete** icon (![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7976f2a768bb48dcd8b466fbde2d438512ed037eb4b434ebadb4904d691c49a6bde906ecf194eca09d3578149cef38de5ea?inline=true)) next to HubSpot. Once confirmed click **Delete** .  

![Warning](https://static.zohocdn.com/zoho-desk-editor/static/images/caution.png/)  
All associated data in existing responses will be deleted. The deleted data cannot be restored.   
![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7971f93caad51fa46fb16b29b85ace2714cd5e75436fa90bf2b5631b2b2afac0ba33c1cf963fe4b5a35f5eb58534440223f?inline=true)  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  

1. The mapped variables will no longer be available in your survey.  
2. No changes will be done to the HubSpot fields.

