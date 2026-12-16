# Send Email Invitations Through Zoho Flow

## Overview

Send email invitations to your respondents based on actions from other applications by connecting your Zoho Survey account with automation services like Zoho Flow. Through this, respondents can receive feedback emails for purchasing a product on an e-commerce site, or for attending a course online.  

### Use Cases

As a marketing executive for an e-learning platform, your task is to email students who have finished a basic course, gathering feedback while also informing them about a discounted opportunity to enroll in an advanced course. To achieve this, utilize Zoho Survey to craft the email, then connect it via Zoho Flow to your organization's CRM account, which holds student leads. This email celebrates their course completion and provides a special promotional code for the advanced course at an exclusive discounted rate.  
As the owner of a cafe, your objective is to send feedback emails to customers who have recently experienced the new 'Zozo Burger'. To accomplish this, create a Zoho Survey email and link it via Zoho Flow to your POS system, housing customer data for the burger purchasers. The email expresses gratitude for choosing the new burger, encourages feedback, and provides a sneak peek into an upcoming combo offer at your establishment as a token of appreciation.  

### How to create an email invitation trigger

1. Select the required survey and click the **Builder** option from the left pane.   
2. Go to the **Publish** tab.  
3. Select the required collector or click **Add New Collector.**   
4. For a new collector, under Email Invites by Zoho Survey, click **Create** , then select the **Create Email** option to begin composing your invitation.  
5. For an existing collector, click **Create Email** to begin composing your invitation.  

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e0ce765b01db2b0d734cfcb9e3af3a085a469d15385aa78233b1edd8cae8c7910c8882bd1afcb830540fda93c20fc0c19?inline=true)

1. Click **Next** .  
2. Enter the sender information and click **Next** .  
3. On the **Send To window** , select **Contacts based on triggers** .  
4. Enter the trigger name.  
5. Click **Create** .  
6. The template for your email invitation trigger has now been created. Open **Zoho Flow** to continue the rest of the configuration.  

### Setting up Zoho Survey - Eventzilla Integration through Zoho Flow

To connect Zoho Survey with Eventzilla, you can use integrations with automation services to push the user data. Zoho Flow is one such automation service provided by Zoho, through which this workflow can be set effortlessly.

1. Go to **My Flows** on the left pane.  
2. Click **Create Flow** .  
3. Enter the required flow name in the **Flow Name** text box.  
4. Choose the folder in which the flow should be placed.   
   1. To choose from an existing folder, click on the **Home** dropdown and select the required folder.  
   2. To create a new folder, click **New Folder.**   
5. Enter information about the flow in the **Description** text box.  
6. Click **Create** .  
7. In the *Choose what triggers the flow* screen, click **Configure** under App.  
8. You can choose from a wide variety of applications available in the app selection screen. In this case, select Eventbrite and click **Next** .  
9. On the Eventzilla trigger selection page, choose the required trigger and click **Next** .  
   1. To request a new trigger, click **Request new trigger** .  
10. Enter the **Variable Name** in the text box.  
11. Choose the available event from the **Event** dropdown.  
12. Choose the required filters from the **Filter criteria** dropdown.  
13. Click **Next** .  
14. In the left pane, search for Zoho Survey in the app search box and click on the dropdown next to it.  
15. Drag the **Send email invitation** event from the list of available events to the Builder section.  
16. Choose the required survey connection in the **Connection** dropdown from the upcoming screen.  
17. Rename the **Connection Name** in the textbox, if required.  
18. In the execution section, select **All Triggers and actions** if you want all the available options to take place. To choose specific triggers and actions, select **Only specific triggers and actions** .  
19. Select the required triggers and actions.  
20. Click **Authorize** .  
21. Choose the Portal ID by clicking on the **Portal ID** dropdown.  
22. Choose the required *Department ID, Survey ID, Collector ID, and Triggered Invitation ID.*   
23. The variable parameters will appear. Insert the variables for each text box by selecting them from the *System Variables* section on the right pane.  
24. Click **Done** .  
25. In the top-right corner, activate your flow by switching it **ON** .   

### How to manage a triggered invitation

1. Select the survey. Go to the **Publish** tab.  
2. Select the collector created for Private audience by Zoho Survey.  
3. To view a triggered invitation, click **View** .  

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573eac256bc0163a64fed175ce8f2f340e64c310590f2fe2c809ec5dcf0c33eac7b6f699adff9fd10e83362e5c41f6c673a0?inline=true)   

1. To edit a triggered invitation, click ![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573ea03d4130e9c8a0176f8c1157297983668e63128c15a793b29fb4b91bff613ce1035c452104a1303916049dd387d5deb3?inline=true), then select **Edit** .  

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573ee0f2251687ee2acf6c1f3801bb234add5d5a9201f594eefb5440a47c870570356ab3e2e630dc13ed79eea955a42284dc?inline=true)

1. To disable a triggered invitation, click ![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e26d65a8a4a5bab47457bc36dd281b5ea81b80e41881608e849eff334b8375cb7fbc2ba23fa5e310f24da85e057c9cd91?inline=true), select **Disable** , and confirm the selection by clicking **Yes, Disable** .  

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e51f75e8178d026ad12a9e8275a662ff88e1462a6b2d808b1c0c75d3a77119928ce859b6464f9bdf73e7293b4a984c154?inline=true)  
![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e89f779390bda22f722362944dcd84467fad3ca974fc0fe6f3db8c90ee175d1e1b85a87ea18f46d8eee959b525ca0f84f?inline=true)

1. To enable a triggered invitation, click ![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e7ec19eb6d5b5a9d3cc525a90469928ebbf7b650be1c71b81bbeea3855efb936b090eff1ba9e00f6be1150a227948f555?inline=true), then select **Enable** .  

![](https://desk.zoho.in/galleryDocuments/edbsn6170b5594b1b0b91b8239720af1a573e307b3b4c92dae01d338cacf7b79d47966857d88194632d2f9d2049128b49ad142b9bf8850475654223dd9f87d0a822dd?inline=true)

### Access:

The email invitation trigger in Zoho Survey can be set through Zoho Flow in the **Plus** , **Pro** , and **Enterprise** plans.

