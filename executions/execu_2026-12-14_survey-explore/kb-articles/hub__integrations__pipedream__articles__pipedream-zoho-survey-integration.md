# Pipedream - Zoho Survey Integration

Pipedream is a powerful automation tool that can integrate thousands of apps and workflows in a single console. Using PipeDream, you can integrate Zoho Survey with any other app which isn't directly available for integration with Zoho.  
Integrate Zoho Survey with your suite of applications through Pipedream to enhance your workflow efficiency. This integration enables you to connect your survey account to multiple applications, automating actions whenever a survey is completed. For example, you can receive real-time notifications in your chat tool, automatically assign tasks according to the survey responses, generate support tickets, issue rewards, send email alerts, or update your CRM with new contacts and leads. By setting up this integration, you streamline the process of managing survey feedback and ensure timely follow-ups and actions.  

## Use Cases:

1. Consider you run a popular food delivery chain. In order to improvise your service, every order ID receives a Customer Feedback form which you wish to track in your CRM software. Using the Pipedream integration, when a response is submitted, you can map it to your CRM software like HubSpot.

<!-- -->

1. Consider a Health survey is being taken for a district, and the data should be updated live onto a collaboration tool like Microsoft One drive or AirTable. If the direct integration of the app isn't available with Zoho Survey it can be integrated using Pipedream.

## How to create a workflow with Pipedream:

1. Log into Pipedream with your credentials.  
2. Click on **New project** , and a new window will pop up. Here, give a name for your project.  

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57aff6b6052b28aeb600a6e23b40e38fc8b7d0ce11c3ce6c0992d2fc8e3f4b77af02159071d67a1b8a1381f7c1e1323b88?inline=true)  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b575620eb74571855fa54b7a3482047618d3f5359e1eba3f7baa5708867b83568c75ce8b1feabce31becff19c8c63b255ba?inline=true)  
3. Then click on **New** and select **Workflow** .  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b578fee6adeaea2b3b8592c63bfb49444d96cc3b3cd9ede49db771350a49f45b12ed5e2de531dee81abf767122f6c7d5af5?inline=true)  
4. Here, too, give a name for the workflow and configure **Execution Controls** . Then click on **Create Workflow** .  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57b2f6ad1a17feca4e3d2f5abfde2503a515b670735c2c13eb92a0bb27f51a25bd6859e2812d3dd2a404968ec4c9a10e18?inline=true)  
5. Click on **Add Trigger** .  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b578e1d572916d1dfd53166792b6d80a6a16a2d78220f850792445e528e243b7d3003edc21e850555613df41f1613f67067?inline=true)  
6. Then search Zoho Survey and select **New Survey Response (Instant)** . This will create a **Trigger** .  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57e3feec0d78734300b2275099ac16c957c43cf11ae79f5c81c4884d42d8d8347a766f8ba54a6a4fe72e479d74be733d3b?inline=true)  
7. Once you've added Zoho Survey as the trigger, you'll be asked to configure the trigger :  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5745a685c1d9f07cc72919c1b0cbbcec56810da46d3590d19b0cc55cd78ad52ac20072f6c39663ad72558965bf7592da3b?inline=true)  
Follow the steps below:  

1. **1** -Map the Zoho Survey account you wish to integrate with Pipedream to the trigger.  
2. **2** -Enter the Portal name of the Survey you're linking in Pipedream.  
3. **3** -Enter the Department under which the survey is created in Zoho Survey.  
4. **4** -Select the Survey from where response data should be collected.  

Give a name for the trigger.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57c1edaa6504d87578a72b08b332450f57988d8732ffc2578034c7acabb33b7878b7734e8d290a7fc0a8f4d21ea92a2a29?inline=true)  
8. Once all the fields for configuring the trigger are filled, the trigger can be tested either by generating a new event or sampling a test event using the original survey.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b571442fa0b2aa47b995bc8bee9b5627e76679e276a9ca8da91a9de81c01327811da67fe08868b17661eee701daffb9d05c?inline=true)  
9. After configuring and testing the trigger, the action should be configured, which is similar to configuring the trigger.  
10. As we are creating an API integration for survey response submission, let's integrate Zoho Survey with Google sheets. For that, search and select Google Sheets.  
11.Choose the **Add Single Row** function from Pre-built actions, and then configure the action by following the steps below:  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b579b54848e6a18d65c4fa20659deddd7930154dd450ce5815e393c723122fa332674a8a3ccde7b63ba044dbc11b2df4454?inline=true)  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5708d077d6812e1d20ab9022edb8af6dcd8b42f49757f2271e578df63f19922596fcfc790b8e2be6d680ca9870412b3d48?inline=true)  

1. **1** - Associate the Google account in which the sheet is hosted.  
2. **2** - Choose the sheet to which the response data needs to be uploaded.  
3. **3** -Select the specific worksheet to which the data will be copied  
4. **4** -Provide the Header values.  
5. **5** -Provide a value for the sheet   

12. Once the action has been configured, test the action as well and check if the data is pushed to the google sheet as shown below:  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57db9fc96d30b1cc8c86d65d5107536da67014e01581686caefa26837b27d8e6bc8d1b38e297921ee443ef5c8074c4461c?inline=true)  
13. Once the test is successful, click **Deploy** , and your Pipedream integration is ready.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b571cff63eed69f8bfb2b601d32447b471598a5ef61cfdc98f9a08067b5d9565413b097d6728e65f9040208731048f630d2?inline=true)  

## How To edit a workflow:

Follow the steps below if you wish to edit an existing workflow in Pipedream:  
1. Log into the Pipedream and view the projects tab  
2. Select the Project you wish to edit. For example, here Zylker Trial is the project that needs to be modified.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b574a996b41f5836d78bf4294f12a5ceb2b740de8f29a887862a566d7988dffaad1b43eb5187e192cde67764f56f88afa07?inline=true)  
3. Inside the project, select the workflow that needs modification  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5773a2b90935136bc843e676a1cfef726582b053cec854183d53696b2f20e35223dab2a2775447874035f2a4aaa90cc287?inline=true)  
4. If it's a trigger you wish to edit:  
a. Hover the cursor over the trigger, and click on the **Edit** button  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57034ba67252ccfaae8d74102b797b4665bb0e77f1f803027580e9de24209ab69fa18c1feda06879dd1cd7f1d964e007b9?inline=true)  
b. Change the flow or configuration as per your requirement and Save the modifications.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b573443493a9a69a73dc99f53f57826154143b43b271e48b882d49ce6ffa41757644a2bc119b1c3f5e8116c680de20f6aa5?inline=true)  
5. If it's an action you wish to edit:  
a. Hover the cursor over the action, and click on the**Edit** button  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b577522eecea9465dfdc37bc586e382375246a00f2e5a06f02c94a80443e1c37238ef3a21f71a1d089d97be2b9f412fcfb7?inline=true)  
b. Change the flow or configuration as per your requirement and Save the modifications.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b573df5642044d786d0cc31f55b738707dcbe352cd1fd534a653214d561cdb7d3ce3261b87abd67b89d8c2f47501cb3213c?inline=true)

