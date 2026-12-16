# Webhook

Trigger a [webhook](https://en.wikipedia.org/wiki/Webhook) whenever someone responds to your survey. You can send the data you received in the callback URL to various other services. Process this data to use however you want.   

### To configure webhook:

1. Click the *Hub* tab.   
   ![Hub](https://www.zohowebstatic.com/sites/default/files/survey/help/hub2x.png)  
2. Click the *Triggers* section.   
   ![triggers](https://www.zohowebstatic.com/sites/default/files/survey/help/triggers2x.png)  
3. Click **Create** in the *Webhook* section.   
   ![webhook-create](https://www.zohowebstatic.com/sites/default/files/survey/help/webhook-create2x.png)  
4. Type a name for your webhook in the *Name* field.   
   ![New webhook](https://www.zohowebstatic.com/sites/default/files/survey/new-webhook-survey2x.png)  
5. Type the URL to be notified in the *POST URL* field.   
   1. To configure survey responses in the request body, select the format of your request in the *Request Body* section:   
      1. **Form data** - to receive the responses as form data   
      2. **JSON** - to receive the responses in JSON format   
         1. Type in a key or a name in the *Name* field.   
         2. Click the *Value* dropdown to map responses and merge tags to a given name. To add direct values to your field, select **Direct value** in the *Value* dropdown, then type in the corresponding value.   
            ![Request body JSON](https://www.zohowebstatic.com/sites/default/files/survey/request-body-direct-value-survey2x.png)
         3. To add values from [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) to your field, select **the variable** from the *Value* dropdown.  

![](https://desk.zoho.in/galleryDocuments/edbsn725b6458543d2373868516e687dbd02412a1d909cb0856d2f3118d89dcd707a6d76d3ce51a1977b261be80ce01d3faee890fe042a952c4cbb602cb31520ce013?inline=true)  

1. To configure responses in the *Query Parameter* and *Header* sections, click **Add Query Param** or **Add Header Data** in the *Query Parameter* and *Header* sections. respectively.   
   ![Query Parameter and Header](https://www.zohowebstatic.com/sites/default/files/survey/query-param-survey2x.png)  
   1. Type in a key or a name in the *Name* field.   
   2. Click the *Value* dropdown to map responses and merge tags to a given name. To add direct values to your field, select **Direct value** in the *Value* dropdown, then type in the corresponding value. You can use the *Header* section for authentication purposes such as API Key, OAuth Token, and Auth Token. And, you can map questions only in the*Request Body* and *Query Parameter* sections.   
   3. Click **+** to add more names and keys.   
   4. Click **x** to remove any data you added.   
1. Click **Save** .   

### Sample JSON Data (with name)

```
         jsonName={  
         "singleChoice":"Agree",
         "directValue":"Zoho Survey",
         "multiChoice":[  
         "Sunday",
         "Thursday",
         "Saturday"
         ],
         "numeric":"1996",
         "email":"
         
         
         xyz@zoho.com
         ",
         "responseId":"xxxxxxxx155013"
         }
         
      
```

### Sample JSON Data (without name)

```
         {  
         "singleChoice":"Agree",
         "directValue":"Zoho Survey",
         "multiChoice":[  
         "Sunday",
         "Thursday",
         "Saturday"
         ],
         "numeric":"1996",
         "email":"
         
         
         xyz@zoho.com
         ",
         "responseId":"xxxxxxxx155013"
         }
         
      
```

### Limitations

1. Currently, we only support POST.   
2. We don't support piped fields in the callback.   

### To make edits to a webhook I created:

1. Click the *Hub* tab.   
   ![Hub](https://www.zohowebstatic.com/sites/default/files/survey/help/hub2x.png)  
2. Click the *Triggers* section.   
   ![triggers](https://www.zohowebstatic.com/sites/default/files/survey/help/triggers2x.png)  
3. Click **Manage** in the *Webhooks* section.   
   ![webhook-manage](https://www.zohowebstatic.com/sites/default/files/survey/help/webhook-manage2x.png)  
4. Click ![webhooks-edit-icon](https://www.zohowebstatic.com/sites/default/files/survey/help/webhooks-edit-icon2x.jpg) to make edits to your webhook.   
5. Click the delete icon to delete the webhook you created.   
6. Click **Delete** in the following popup.   
   ![webhook-delete-confirm](https://www.zohowebstatic.com/sites/default/files/survey/help/webhook-delete-confirm2x.png)  
7. Click ![webhooks-sync-status-icon](https://www.zohowebstatic.com/sites/default/files/survey/help/webhooks-sync-status-icon2x.jpg) to check the status of your survey's synchronization with your server or app.   

### To check the synchronization status of your webhook:

1. Click the *Hub* Tab.  
2. Open the webhook you have created.  
3. Click **Sync Status** .  
4. To check the status for each response, hover over the response and click ![webhooks-sync-status-icon](https://www.zohowebstatic.com/sites/default/files/survey/help/webhooks-sync-status-icon2x.jpg).  

![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv4d1577d5ebaf4afd8468be01659f901d)

