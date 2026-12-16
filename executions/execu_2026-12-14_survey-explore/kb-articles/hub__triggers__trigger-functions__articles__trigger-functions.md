# Trigger Functions

Zoho Survey is integrated with [Deluge](https://www.zoho.com/deluge/help/), our online scripting language, which can help you add functions to automatically perform actions when responses are submitted. Use Deluge and APIs to create connections and push data to third-party services or other Zoho products, even if they aren't yet integrated with Zoho Survey. For example, you can set a trigger to create a support ticket in Zoho Desk when a bad review comes in, or send a thank you email every time a response is submitted.   
The trigger function screen has the following components:   
**Syntax** : The scripts available on the left pane   
**Editor** : The Deluge editor where you add scripts to trigger actions   
**Variables** : The survey responses for each question to be used in the script, on the right pane   
**Templates** : The pre-written, ready-to-use code   
**Logs** : The log list for debugging purposes   
**[Connections](https://www.zoho.com/deluge/help/deluge-connections.html)** : The connections that you would need to perform integrations within Zoho products   
![Trigger functions in Zoho Survey](https://www.zohowebstatic.com/sites/default/files/survey/trigger-function-code-survey2x.png)  

### To enable trigger functions in your survey:

1. Click the *Hub* tab.   
   ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv1d7968c9b86e4beb92bc374f71fba44f)  
2. Click the *Triggers* section.   
   ![triggers](https://www.zohowebstatic.com/sites/default/files/survey/help/triggers2x.png)  
3. Click **Create** in the *Trigger Function* section.   
   ![trigger-function-create](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-function-create2x.png)  
4. Drag and drop syntax from the left pane into the script editor.   
   ![trigger-function-syntax](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-function-syntax2x.png)  
5. Copy variables using the [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) list and templates from the right pane and paste them into the script based on your requirements. Read more about built-in Deluge functions [here](https://www.zoho.com/deluge/help/built-in-functions.html).  
6. ![](https://desk.zoho.in/galleryDocuments/edbsn725b6458543d2373868516e687dbd0242df3a13adc80b11ec27717e0d359911aabff020315cd12b901eb71ce77db966bed1f3a0bd92f8006238424770a558018?inline=true)  
   ![Templates in trigger function](https://www.zohowebstatic.com/sites/default/files/survey/trigger-function-templates-survey2x.png)  
7. Click ![Keyboard shortcuts in Survey trigger function](https://www.zohowebstatic.com/sites/default/files/survey/keyboard-shortcuts-survey2x.png) to access the keyboard shortcuts.   
   ![Detailed keyboard shortcuts in trigger function](https://www.zohowebstatic.com/sites/default/files/survey/detailed-keyboard-shortcuts-survey2x.png)  
8. Click **Save** .   
   ![trigger-function-save](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-function-save2x.png)  

### To remove a function:

1. Click **Remove Function** in the top right corner of the script builder to remove a function you have added.   
   ![trigger-function-remove](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-function-remove2x.png)  
2. Click **Yes** in the confirmation message that opens.   
   ![trigger-function-remove-confirm](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-function-remove-confirm2x.png)  

### To check the logs:

1. Click **Show Logs** in the bottom left corner of the Deluge editor. Use the logs for debugging purposes.   
   ![trigger-function-show-logs](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-function-show-logs2x.png)  
2. Click **Refresh Logs** to update the logs.   
   ![trigger-function-refresh-logs](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-function-refresh-logs2x.png)  
3. Click **Hide Logs** to close the log window.   
   ![trigger-function-hide-logs](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-function-hide-logs2x.png)  

### To add a connection:

1. Click **Manage Connections** and select **Add Connection** . You can perform the following actions here:   
   ![trigger-functions-manage-connections](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-functions-manage-connections2x.png)  
   2. [Pick Your Service](https://www.zoho.com/deluge/help/deluge-connections.html#default)  
   ![Select a service to trigger a function](https://www.zohowebstatic.com/sites/default/files/survey/pick-your-service-survey2x.png)  
   1. Select a service in the *Pick Your Service* section.   
   2. Type a connection name in the *Connection Name* field.   
   3. If there are scopes available for the service, you can select them from the *Scope* list.   
   4. Select the checkbox to use the credentials of the logged in user.   
   5. Click **Create and Connect** .   
   6. Type the API key into the *Please enter the API Key* text box.   
   7. Click **Save Details** .   
   8. Click **Accept** to allow the users to access the listed information, and your connection status will change to Connected.   
   9. Click **Reject** if you don't want to allow them to access the listed information.   
   10. Click **Back** to go back to the previous page.   
   11. Press **esc** to close this process.   

### To add a service that isn't available as a connection:

1. Click **Custom Service** .   
2. Type a name for your service in the*Service Name* field.   
3. Select an authentication type in the *Authentication Type* dropdown.   
4. Select the parameter type in the *Param Type* dropdown.   
5. Type a connection name in the *Connection Name* field.   
6. Select the checkbox that follows to use the credentials of the logged-in user.   
   7. Click **Create and Connect**.  
   ![Select a custom service](https://www.zohowebstatic.com/sites/default/files/survey/custom-service-survey2x.png)  

### To edit a connection:

1. Hover over the connection and click the edit icon on the *All Connections* page.   
   ![trigger-function-edit-connection](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-function-edit-connection2x.png)  
2. Make the necessary changes and click **Update**.

![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv588e76b2dd33452d97ff0bf2c9ab6fef)  

### To view all your connections:

1. Click **Manage Connections** . You will be taken to the *All Connections* page.   
   ![trigger-functions-manage-connections](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-functions-manage-connections2x.png)   
2. Click **Own Connection** to view all the connections you have created.

![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv15b28eef664f4b93ae47cec0e38043c6)  

### To reconnect:

Hover the mouse over a connection and click **Connect** or click the plug icon ![trigger-function-reconnect](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-function-reconnect2x.png) on the *All Connections* page.  
![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcvff5481db60554405b1563a0e6b74320f)  

### To delete an existing connection:

1. Hover the mouse over a connection and click **Delete** on the *All Connections* page.   
   ![trigger-function-delete-connection](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-function-delete-connection2x.png)  
2. In the confirmation message that follows, click **Yes, Delete** .   
   ![trigger-function-delete-connection-confirm](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-function-delete-connection-confirm1x.png)  
Read more about Deluge [here](https://www.zoho.com/deluge/help/).

