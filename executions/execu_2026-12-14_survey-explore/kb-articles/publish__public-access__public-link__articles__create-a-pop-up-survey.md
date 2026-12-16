# Create a Pop-Up Survey

## Overview

A pop-up survey appears as an overlay on your website, automatically prompting visitors to share their feedback without navigating away from the page. This is an effective way to capture real-time feedback from website visitors and improve user experience based on their responses.  

### How to create a pop-up survey

1. Select a survey and go to the **Publish** tab.  
2. Click **Add New Collector.**   
3. Click **Create** under the Public Link option in the Public Access section of the **Builder** tab to publish your survey.  

![](https://desk.zoho.in/galleryDocuments/edbsne8d37f01bc47e837f5d4b1df8e6f652f161a8fa4a0c4f35f2ad63c3bae5d984ca4bdfdf4146737cbca25ecb5c76c09f8ed0cbabc43e9970cb51222f979535301?inline=true)  
![](https://desk.zoho.in/galleryDocuments/edbsn8b16e9ba2ada4600b71e271270227f70c1a0bfd46666e86c5b36c971cf35f550e21554e9aba2711212a17d8a2d52330c1a8889f7c53d6af262cef4a70d076709?inline=true)

1. Click **Configure \& Regenerate** to customize your pop-up survey.  

![](https://desk.zoho.in/galleryDocuments/edbsn8b16e9ba2ada4600b71e271270227f709bad5f65625c1a18caccd814fb8bb47f73a9cad0708912d6d936c7e6c2e007aac306b45dfc318402cde0642cfda6c85f?inline=true)  

### Customize Pop-Up Survey

1.

   ### Pages with Pop-Up

> 1. **Show on all pages:** Displays the pop-up on every page.  
> 2. **Show on chosen pages:** Displays the pop-up on selected pages only.
![](https://desk.zoho.in/galleryDocuments/edbsn8b16e9ba2ada4600b71e271270227f70537e5644bff75985ae74a6eae1923f5f7182a2c3ef2bdc6688a651f2e9c999e4e878ef85d67ddc56fd7915cc69984fdf?inline=true)  

1.

   ### **Pop-Up page data**

> > ![](https://desk.zoho.in/galleryDocuments/edbsn8b16e9ba2ada4600b71e271270227f70022824d46d1295a365dd85e6226c11beb42ab4fda7132e1113607edb86b56f04256d13e8e29dc6f27d7cc5e3946e6d62?inline=true)  
> > Click the **Data from** dropdown list and select one of the following to fetch data from your website and record them in the survey.  
> >
> > 1. **URL Param** - Select URL param to get data from an URL parameter in the survey link.  
> >    1. **Data from** - Select URL param.  
> >    2. **Variable name** - Enter a variable name sent in the URL for which data is to be retrieved.  
> >    3. **Respondent / custom variable** - Map the respondent variable name to be used in the survey. Click **Create Custom Variable** to create a variable to map the URL parameter in the survey.   
> > 2. **Cookie Value** - Select C**ookie Value** to get data from cookies.  
> >    1. **Data from** - Select Cookie Value.  
> >    2. **Variable name** - Enter a variable name to search in the cookies for which data is to be retrieved.  
> >    3. **Respondent / custom variable** - Map the respondent variable name to be used in the survey. Click **Create Custom Variable** to create a variable to map the cookie parameter in the survey.   
> > 3. Script Variable - Select Script Variable to get data from scripts.  
> >    1. **Data from** - Select Script Variable.  
> >    2. **Variable name** - Enter a variable name to search in the script for which data is to be retrieved.  
> >    3. **Respondent / custom variable** - Map the respondent variable name to be used in the survey. Click **Create Custom Variable** to create a variable to map the script parameter in the survey.  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note: The respondent or custom variable will be hidden in the live survey but shown in the reports. Learn more about [custom variables](https://help.zoho.com/portal/en/kb/survey/publish/private-audience/distribute-surveys-using-by-other-services/articles/create-custom-variables-for-url-parameters-13-7-2026#How_to_create_custom_variables_for_URL_parameters).

1.

   ### Pop-Up Timing

> Select from the following in the Pop-up timing section to choose when the pop-up should appear.  
> ![](https://desk.zoho.in/galleryDocuments/edbsn8b16e9ba2ada4600b71e271270227f70d2c7465a77e7d5e8b9f54f3dd1840522bdc716d3a8da8015ecb021624f2a2f514d578d3b1443d47a60e821057ed524a5?inline=true)
>
> 1. **Immediately after the page loads** - The survey appears as soon as the page loads.  
> 2. **On script function call** - Trigger the pop-up by calling the zsShowPopup() function.  
> 3. **After __ seconds on the page** - Enter a value for the number of seconds after which the survey should appear.  
> 4. **After an exit intent** - When the respondent tries to leave a page.  
> 5. **After scrolling __ % of the page** - The pop-up appears after the respondent scrolls the specified percentage of the page.  
> 6. Pop-Up Position - Select from the following in the Pop-up position section to set an alignment for the pop-up.  
>    6. Top left  
>    7. Top right  
>    8. Center  
>    9. Bottom left  
>    10. Bottom right
>
> ![](https://desk.zoho.in/galleryDocuments/edbsn8b16e9ba2ada4600b71e271270227f70368962ef53e353c24e0d608d7c7c20adce26a87de8b1fc55a1b7140b6cbd4f632946a97852ea5151ac4178359b16b717?inline=true)  

1. **Pop-Up Height**

> Select one of the following options in the Pop-up height section to set the height (between 350px and 700px) of the pop-up.  
> ![](https://desk.zoho.in/galleryDocuments/edbsn8b16e9ba2ada4600b71e271270227f7076ec7ae0cd20baad88e563e676b9cc3b125906b4307ca50887a26284640379af565239f1298c79253820d64d1afe2fb7?inline=true)

1. To always keep the height fixed, enter the height in the Fixed height field.  
2. Adjust the height based on the question size by entering the minimum and maximum height required in the Minimum height and Maximum height fields respectively.  
1.

   ### **Minimize Pop-Up**

> Select one of the following options in the Minimize pop-up section to choose the view when the pop-up is minimized:  

1. Minimize the pop-up only on the current page.  
2. Always keep the pop-up minimized until the user maximizes the survey.   
1.

   ### Close Pop-Up

> Select one of the following options in the Close pop-up section to choose the view when the pop-up is closed:  
>
> 1. Close the pop-up only on the current page   
> 2. Do not show this again  

1.

   ### Pop-Up Options

> Select the required options from the Pop-up options section.  
> ![](https://desk.zoho.in/galleryDocuments/edbsn8b16e9ba2ada4600b71e271270227f701c7e1aaec097e5fb945f613fe80ade7801a7e5c21a953e935a415822d2dfc1d06f05306d1823fcb58eb31063f23ca54f?inline=true)

1. Choose **Hide pop-up** if you want to hide the pop-up when the survey is redirected to a custom end page based on a restriction that has been set up.  
2. Choose the **Freeze** **the page** checkbox if you want to freeze the page when survey is opened.   

Click **Regenerate Script** to generate your script. You can use the generated script on all the pages of your website after the \<body\> tag.   

## Sample Script

\<script\>(function(w,d,s,u,f,m,n,o){o='https://survey.zohopublic.in';w\[f\]=w\[f\]\|\|function(){(w\[f\].p=w\[f\].p\|\|\[\]).push(arguments);};m=d.createElement(s),n=d.getElementsByTagName(s)\[0\];m.async=1;m.src=o+u;n.parentNode.insertBefore(m,n);zs_intercept(o,'survey-id',{"minimizeView":1,"displayPeriod":3,"hideEndPage":true,"pageScrollAmount":40,"height":690});})(window, document, 'script', '/api/v1/public/livesurveys/vsNJO1/popup/script', 'zs_intercept');\</script\>

