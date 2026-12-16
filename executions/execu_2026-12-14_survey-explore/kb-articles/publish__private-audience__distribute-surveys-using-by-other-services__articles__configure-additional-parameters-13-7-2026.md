# Configure Additional Parameters

## Overview

Set up extra parameters to pass additional context into the survey alongside respondent responses. Use these to pass values like location, department, or campaign ID into the survey. Parameters can be assigned a direct value or mapped to a merge tag from your distribution service.  

### How to configure additional parameters

1. Go to the **Publish** tab.  
2. Click **Add New Collector** .  
3. Under Invites by Other Services, click **Create** . ![](https://desk.zoho.in/galleryDocuments/edbsnef035d0ab2151d5a2d91d37445f035a76ea59a1799127e1989502b37cf352ab064500863c5a5f409095e55db68716e3231ce68c42650c390bfd26bfd1e113282?inline=true)

<!-- -->

1. Select the distribution service you want to use to send the survey, then click **Continue** .  

![](https://desk.zoho.in/galleryDocuments/edbsnef035d0ab2151d5a2d91d37445f035a7167dadc0ce4f480b891914084256590339f3520c63f266dcd6fdb0cccd918d93c57d851eca81f65e776bb67d016f6e5a?inline=true)

1. Configure additional parameters as follows:   
   1. To add additional parameters, click **Add** in the Additional Parameter section. Select a parameter name from the dropdown list. If not listed, you can [create custom variables](https://help.zoho.com/portal/en/kb/survey/publish/private-audience/invites-by-other-service/articles/create-custom-variables-for-url-parameters-13-7-2026) and use them here.   
   2. Assign a value to it. You can either assign a direct value to the parameter or select an existing merge tag.   
   3. Click **Create Collector** .  

![](https://desk.zoho.in/galleryDocuments/edbsnef035d0ab2151d5a2d91d37445f035a7cafe69fc6c1885ee3c5072c964f06da2eeaddc3bb6029add1460e14fd957be1bb908b7aff5d98c02dba5a4fcb5bed0e1?inline=true)  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Notes  
Zoho Survey supports standard merge tags as parameter values for each of these email distribution services. However, these services will all have more merge tags that you can insert in the templates by using direct value. These merge tags will be replaced with the parameter values assigned to the custom variables. For example, see the list of merge tags [Zoho CRM](https://help.zoho.com/portal/en/kb/crm/customize-crm-account/customizing-templates/articles/standard-merge-fields) and [Zoho Campaigns](https://help.zoho.com/portal/en/kb/campaigns/user-guide/settings/merge-tags/articles/predefined-merge-tags#How_to_add_merge_tags_in_your_email_campaign) support.  
If you have only one question in your survey, you can enable [Skip the first page if all the questions are prepopulated](https://help.zoho.com/portal/en/kb/survey/design/settings/articles/survey-settings#To_skip_the_first_page_if_all_the_questions_are_prepopulated) checkbox under Settings to prevent your respondents from getting redirected to a new page to submit their response.

