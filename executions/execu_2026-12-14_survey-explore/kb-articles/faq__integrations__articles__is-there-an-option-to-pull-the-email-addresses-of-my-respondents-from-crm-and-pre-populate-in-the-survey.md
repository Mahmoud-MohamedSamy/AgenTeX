# Is there an option to pull the email addresses of my respondents from CRM and pre-populate in the survey?

You can pull the email address from Zoho CRM and prepopulate it in the survey.

If the survey email invitation is sent from Zoho CRM, please perform the following steps:  

1. Navigate to the survey builder and click the **Hub** tab.
2. Click **Integrate** in the Zoho CRM section, and select the required CRM module.
3. Use the sync type as **Update record** .  
4. Select the checkbox *Prepopulate survey answers with information from Zoho CRM* .  
5. Map the Email field from Zoho CRM with the Email question in Zoho Survey.  
6. Click **Save**.  
When the surveys are sent from Zoho CRM, the mapped Email field will automatically be prepopulated with the data from Zoho CRM.   
[Read on to learn how to integrate Zoho Survey with Zoho CRM](https://help.zoho.com/portal/en/kb/survey/hub/integrations/zoho-crm/articles/zoho-crm).   
[To prepopulate the survey questionnaire](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Autofill)[using the autofill feature](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Autofill) and pass the email address as a URL parameter:

1. Log on to your Zoho Survey account.  
2. Add an **Email** question.  
3. Select **Prepopulate answer** .  
4. Click **URL Parameter** in the *Value from* the dropdown.  
5. Type in the parameter name as **Email** in the Parameter Name text box.  
6. Click **Save** .  
7. Navigate to the **Launch** tab and click **Publish** .  
8. Copy the survey URL from the web link text box.  
9. After completing this, log in to your Zoho CRM account.  
10. Click the **Settings** icon and select **Setup** .  
11. Select **Templates** in the Customization section.  
12. Click **New Template** .  
13. Click **Select Module** and select **Next** .  
14. Select a **Blank Template** .  
15. Type in the **Name** and **Subject** for the template which will be available at the top left corner of the page.  
16. Paste the survey URL and type in '**?** ' followed by '*parameter name=* ' (symbol) in the content text area.  
17. Add a '**#** ' symbol, and you will see the merge tags available in CRM.  
18. Select the merge tag corresponding to the parameter name. For example, if the email is your parameter name, then it should be appended to the survey URL as (<https://survey.zohopublic.com/zs/HPCuOF?email=>${Lead Email}).  
19. Copy the entire text (survey URL with the custom variable appended to it) and click the **Create Link** icon next to the bullet list icon.  
20. Paste the copied text in the *Enter Web URL* text box.  
21. Type in a title for the URL in the *Title* text box, then click **Save** .  
22. Go back to the Zoho CRM homepage and select the module in which you have created the template. For example, if it was a lead module then, select the **Lead** module and select the leads to whom you want to send the survey. Click **Send Email** and select the created email template, and click **Send**.

<br />

