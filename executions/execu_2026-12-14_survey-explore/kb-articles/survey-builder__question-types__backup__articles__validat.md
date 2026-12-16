# Validation

# Overview

**Collect answers you can trust**

Every survey depends on the quality of its answers. A skipped question, a one-word reply, or a stray "NA" in the Other field can weaken the results you worked hard to collect. The **Validation** tab puts you in control, so every response meets your standards before it reaches you.

**Make every answer count**

Mark the questions that matter as mandatory, and respondents cannot continue until they answer. Need more than a single answer? Set how many choices, ranks, rows, columns, or fields respondents must complete. You can also make a rule apply only when respondents choose to answer, so optional questions stay optional.

**Check what respondents type**

Open-text answers are where data goes wrong. With validation on the Other and Comment fields, you can require respondents to explain their choice, limit the length of an entry, or match it against a ready-made format. For rules that are unique to your survey, write a JavaScript snippet to suit your requirements.

**Start with better data**

Set your rules once and let every response meet them. You spend less time cleaning spreadsheets, and more time acting on insights you can rely on.

## Use cases

* **Customer experience:** Require respondents who select Other to explain their choice.
* **Events:** Limit the Other field to a short entry, such as a dietary preference.
* **Human resources:** Block empty and one-word answers.
* **Market research:** Block placeholder text such as "NA" or "test".
* **Education:** Ask students to choose exactly three electives.
* **Product management:** Ask respondents to rank their top three features.
* **Healthcare:** Require first and last names on a feedback form.
* **Banking and insurance:** Collect at least two documents in an application form.

## Mark a question as mandatory

Mark a question as mandatory so respondents must answer it before they continue or submit the survey.

1. Open the survey and select **Builder**.
2. Select the question.
   3. Select the **Validation** tab.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb8aa6122f9411adea5fc70d15ba5b86bba630c89110a461dbd5b6eb5bc680da24adf75b5fcc6bde18b05854188e4a512a0?inline=true)

<!-- -->

4. In **Validation Rules** , select **Mark as Mandatory**.
5. In **Display this message if rule fails**, enter the message to show when a respondent skips the question. The default message is "This question is mandatory".
6. Click **Save**.

**Supported question types:**

* Multiple Choice (One Answer)
* Dropdown (One Answer)
* Rating Scale
* Star Rating
* NPS
* Slider Scale
* Boolean (Yes/No)
* Short Answer
* Long Answer
* Number
* Email
* Date/Time
* Signature
* Image Selection (Multiple Choice -- One Answer)

## Mark the 'Other' field as mandatory when the 'Other' option is selected

Require respondents to enter text when they select the **Other** option. Without this rule, respondents can select **Other** and leave the field empty.

1. Open the survey and select **Builder**.
2. Select the question.
   3. In the **Editor** tab, select **Add Other field** and enter a field label.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb8b8df0e0c65fa02e6b118c0d7cc90e5dff8cc5ad891f5da284178ba88d5525297aa85162f003f96386ff0559db20a5bc8?inline=true)
4. Select the **Validation** tab.
   5. In **Validation Rules** , select **Mark the 'Other' field as mandatory when the 'Other' option is selected**.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb81ca1f2b03eb852f67dbb9b4f0b2dfc5228378b4ac4ca214b7381e2315de56667087af979e676636c7661bc06d0254b9c?inline=true)
6. In **Display this message if rule fails**, enter the message to show when the 'Other' field is empty. For example: 'You've selected 'Other'. Please provide details to continue'.
7. Click **Save**.

**Supported question types:**

* Multiple Choice (One Answer)
* Multiple Choice (Many Answers)
* Dropdown (One Answer)
* Dropdown (Many Answers)

## Set the required number of answers

Use this option to control how many answers respondents select in a question. Choose a condition and a number, and Zoho Survey checks each response against them. If the number of selected answers does not meet the rule, the respondent sees your error message and cannot continue until they correct the answer.

1. Open the survey and select **Builder**.
2. Select the question.
3. Select the **Validation** tab.
   4. In **Validation Rules** , select **Set the required number of answers.**  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb88e4512b113b32aeeeb3f707e47530b1d110621414215a259173c7387710ec368704ebc965e935b6a74f21761d820e74d?inline=true)
5. In the first dropdown list, select a condition, for example, **at least**.

|---------------|---------------------------------------|
| **Condition** | **Respondents must select**           |
| At least      | The number you set, or more           |
| At most       | The number you set, or fewer          |
| Exactly       | The number you set                    |
| Between       | Select the lowest and highest numbers |

![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb80b3ef0ba3dca104c9a5488cf0cc955191083fe0f4b58e36c8da81b18dc9ff07e31b290a3579cbba0c2bbc1716f647518?inline=true)

   6. In the second list, select the number. For example,select **at least** and then **2** . Here, respondents must select **at least 2** answers before they can continue.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb88f0936a979da0f6653ca7793b1e146b64eb64465dada0863cb4a22aa3fb3d41d0b7acf30b9adca9caf5890e6df028a4e?inline=true)
7. Select **Select mandatory rows** to require specific rows to be answered.
      1. Select the **Select Row** dropdown list and choose a row from the list.  
      ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb8a4a20a65f637dfe732c11a13d76a470878e286e4819de11706cd835f0859839308828c129e5269a17d14867516ea0c76?inline=true)
   2. Repeat to add more rows. Each selected row appears as a tag.
   3. To remove a row, select the **X** on its tag.
   8. Select **Validate this rule only when answered**, to apply the rule only when a respondent answers the question. Respondents can skip the question. If they answer it, they must meet the rule.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb8cb5be8ead6f0e7602c0d7762fd4b7da144567a1af72e781ea357cae760aabd2154d5ca7d87d33479a4de7749647d0e90?inline=true)

9. In **Display this message if rule fails**, enter the message to show when the rule is not met.
10. Click **Save** .  

**Supported question types:**

* Multiple Choice (Many Answers)
* Dropdown (Many Answers)
* Image Selection (Multiple Choice -- Many Answers)
* Image Selection (Star Rating)  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  
This option isn't available for At least and 1, because that rule already makes the question mandatory.  

Mark the 'Other' column as mandatory when the 'Other' option is selected

Use this rule to require text in the 'Other' column when a respondent selects the 'Other' option. If the column is empty, the respondent sees your error message and cannot continue.

1. Open the survey and select **Builder**.
2. Select the question.
3. In the **Editor** tab, select 'Add Other column' and enter a label.
4. Select the **Validation** tab.
   5. In **Validation Rules** , select **Mark the 'Other' column as mandatory when the 'Other' option is selected**.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb81e9c2d214febac1b834f541f62a6dd984a550b92b0a72a9208877cddf620a85f60f359328541d27f3cfd9288c940d927?inline=true)
6. In **Display this message if rule fails**, enter the message to show when the 'Other' column is empty. For example: 'You selected Other. Enter details to continue'.
7. Click **Save**.

**Supported question types:**

* Matrix Choice (One Answer)
* Matrix Choice (Many Answers)

## Select required fields

Use this rule to choose which fields respondents must complete. If a respondent leaves a selected field empty, the respondent sees your error message and cannot continue.

1. Open your survey in the builder and select the question.
2. Select the **Validation** tab.
3. In **Validation Rules** , select **Select required fields**.
   4. In the **Select Field** dropdown list. For example **First Name**.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb8f2af6643b0b3bb19cb9c9bc7cfa0f1f51dcd264d181d68bd569d882741a239d150f32ac31b7fcfdecaa95965bdd7f26b?inline=true)
   5. To add more fields, select the **Select Field** again and choose another field.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb891dd71a99f861064d4aa92e5a90c6ae2902adfdb256ed9dca622938493cad4e9da1b025698ccf8b509ac8739f2a31490?inline=true)  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb8b4b8bf5ca36e2e24c21a75ef2b089ad8466e84f7ac34bda1955c5bd1900b46ac8fd0859e60a77131a9348d47592a7557?inline=true)
6. In**Display this message if rule fails**, enter the message that respondents see when they skip a required field. The default value is 'This question is mandatory'.
7. Click **Save**.

**Supported question types:**

* Full Name
* Contact Information

## Set the required number of fields

Use this rule to control how many fields respondents must complete. Choose a condition and a number, and Zoho Survey displays your error message when the count does not meet the rule.

1. Open the survey, select Builder, and select the File Upload question.
   2. In the **Editor** tab, add the upload fields you need.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb83d358ec1aa368125964b1a7454d695fb18f3ac36f8743ecdba35f273323e81f0b5d17f5ceafdd126916a65c2e00e44dc?inline=true)
3. Select the **Validation** tab.
   4. In **Validation Rules** , select the **Set the required number of fields** checkbox.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb86660063ad16da7f7c2cf09b04203bf915e4ed28fa5ec76ad6d48efdac20c81c8d5f40ac734acfe0b5ea21454a0d3fdf3?inline=true)
5. In the first dropdown list, select a condition:
   1. **At least:** Respondents must complete at least the number you set.
   2. **At most:** Respondents can complete up to the number you set.
   3. **Exactly**: Respondents must complete the exact number you set.
      4. **Between**: Respondents must fill in the number of fields within a range. Select the lowest and highest numbers for the range.  
      ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb89020565aa4228fabee4d248d5b22d43f442896fc3618c0e62d6347a40520f9ab912640040a402adaca8505b30b9a3804?inline=true)
6. In the second dropdown list, select the number of fields.
7. Select **Select mandatory fields** checkbox to require specific fields.
   * In **Select Field,** choose a field.
   * Repeat to add more fields. Each selected field appears as a tag.
     * To remove a field, select the **delete** ( ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb8a0b49e9fde5262894454b4a3fb3d022e53ac010a73807a68ca77673d1ff377cb76a4df1359ca178bc150a5790a0128aa?inline=true)) icon on its tag.  
     ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb8602e37660ddd64908cbb4b660eb96394da6700a58c92eef1e2033d6b172a503a15053d8d662202daaf3b0e69c9d12325?inline=true)
8. Select **Validate this rule only when answered**, to apply the rule only if a respondent answers the question. Respondents can skip the question. If they answer it, they must meet the rule.

**Examples**

**Collect at least two documents:** Select **at least** , then **2**. Respondents must upload files in at least two fields.

**Require ID proof and allow optional documents :** Select **at least** , then **3** . Select **Select mandatory fields**, and add the fields for the ID proof and the address proof. Respondents must complete both fields and one more field of their choice.

9. In **Display this message if rule fails**, enter the message that respondents see if the rule is not met. The default message is "This question is mandatory".
10. Click **Save**.

**Supported question types:**

* Continuous Sum
* Multiple Textboxes
* File Upload  

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  
This option is not available when the rule is at least and 1, because that rule already makes the question mandatory.

## Set the required number of ranks

Use this rule to control how many options respondents must rank.  
Choose a condition and a number, and Zoho Survey displays your error message when the count does not meet the rule.

1. Open the survey, select **Builder** , and select the **Ranking** question.
2. In the **Editor** tab, enter the options.
3. Select the **Validation** tab.
   4. In **Validation Rules** , select the **Set the required number of ranks**.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb86bf0066693283d159601601f9474b99df16e5ce7e3b6cce2c2c7395c67481981cc034f909a9375b7fec3ce239a248702?inline=true)
5. In the first dropdown list, select a condition:
   * **At least:** Respondents must rank at least the number you set.
   * **At most:** Respondents can rank up to the number you set.
   * **Exactly:** Respondents must rank the exact number you set.
   * **Between:** Respondents must rank a number within a range.
   6. In the second dropdown list, select the number of ranks. The list starts with **All**, followed by the numbers 1, 2, 3, and so on.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb83bb33d543d74adc71881d07bf98df48efe311586714872944c4dc2daf8b56edb26fe9ddfe08400381279f79f8b794177?inline=true)
7. Select **Select mandatory rows**checkbox to require specific rows.
     * In **Select Row** dropdown list and choose a row.  
     ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb87c184ec9b34a011bf147c982610de2d7720c680649dca02b43cab98d3d148d00dcfe8ad73dcc71edb1e649ea94bb0424?inline=true)
   * Repeat to add more rows. Each selected row appears as a tag.
   * To remove a row, select the **delete** ( ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb82619f6c631e5a84fa308eaa85973856f5df1444ffb15983f157d78a2517fd5baaf8439dd86cc4146452a826871535ddf?inline=true)) iconon its tag.
8. Select **Validate this rule only when answered** to apply the rule only when a respondent answers the question. Respondents can skip the question. If they answer it, they must meet the rule.

**Examples**

* A Ranking question that asks respondents to rank sweets: Sweet A, Sweet B, Sweet C and Sweet D
* **Rank every sweet.** Select **at least** and then **All**. Respondents must rank all four sweets.
* **Rank the top three.** Select **exactly** and then **3**. Respondents must rank three sweets.
* **Rank within a range.** Select **between** , then **2** and **3**. Respondents must rank at least two, and no more than three.
* **Always include two favorites.** Select **at least** and **3** . Then select **Select mandatory rows**, and add Sweet 2 and Sweet 3. Respondents must rank both sweets, and one more sweet of their choice.
* **Make the question optional.** Select **at least** and **3** . Then select **Validate this rule only when answered**. Respondents can skip the question. If they answer it, they must rank at least three sweets.

9. In **Display this message if rule fails**, enter the message that respondents see when do not meet the rule. The default message is "This question is mandatory".
10. Click **Save** .  

**Supported question types:**

* Ranking  

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  
When you select All, respondents must rank every row. The Select mandatory rows option is unavailable, because every row is already mandatory.  

## Set the required number of rows

Use this rule to control how many rows respondents must answer.  
Choose a condition and a number, and Zoho Survey displays your error message when the count does not meet the rule.

|----------------------------|-------------------------------------|
| **Question type**          | **What respondents do in each row** |
| Matrix Choice (One Answer) | Select one column                   |
| Matrix Rating Scale        | Select a rating on the scale        |
| Matrix Star Rating         | Select a star rating                |

1. Open the survey, select **Builder** , and select the question. In the **Editor** tab, enter the rows.
2. Select the **Validation** tab.
3. In **Validation Rules** , select **Set the required number of rows**.
4. In the first dropdown list, select a condition:
   * **At least:** Respondents must complete at least the number you set.
   * **At most:** Respondents can complete up to the number you set.
   * **Exactly:** Respondents must answer the exact number of rows that you set.
   * **Between:** Respondents must complete a number within a range. Select the lowest and highest numbers for the range.
5. In the second dropdown list, select the number of rows. The list starts with **All**, followed by the numbers 1, 2, 3, and so on.
6. Select **Select mandatory rows** to require specific rows.
   * Select the **Select Row** box and choose a row from the list.
   * Repeat to add more rows. Each selected row appears as a tag.
   * To remove a row, select the **delete** ( ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb8d6b8932abe8bc81c92c4d8309501c3e537fd151ed11ec99ff4e8fa5f81db2502cb8c6a35720b3f292e3e61aca76a4f8c?inline=true)) icon on its tag.

Select **Validate this rule only when answered**, to apply the rule only when a respondent answers the question. Respondents can skip the question. If they answer it, they must meet the rule.

When you select this option, a note appears: "Respondent may skip this question".

**Examples**

**Matrix Choice (One Answer).** A question asks respondents to select how often they use each feature: Dashboards, Reports, Integrations, and Automation. Select **at least** and then **All**. Respondents must answer all four rows.

**Matrix Rating Scale.** A question asks respondents to rate their agreement with six statements on a scale of 1 to 5. Select **between** , then **3** and **5**. Respondents must rate at least three, and no more than five statements.

**Matrix Star Rating.** A question asks respondents to rate a hotel stay on Cleanliness, Staff, Food, and Location. Select **at least** and then **3** . Then select **Select mandatory rows**, and add Cleanliness. Respondents must rate Cleanliness, and two more rows of their choice.

**Make the question optional.** Select **at least** and then **2** . Then select **Validate this rule only when answered**. Respondents can skip the question. If they answer it, they must answer at least two rows.

7. In **Display this message if rule fails**, enter the message that respondents see when they break the rule. The default message is "This question is mandatory".
8. Click **Save** .  

**Supported question types:**

* Matrix Choice (One Answer)
* Matrix Rating Scale
* Matrix Star Rating  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  
When you select All, respondents must answer every row. The Select mandatory rows option is unavailable, because every row is already mandatory.

## Set the required number of rows and columns

Use this rule to control how many rows respondents must answer and how many columns they must select. Choose a condition and a number for each, and Zoho Survey displays your error message when either count does not meet the rule.

1. Open the survey, select **Builder** , and select the question. In the **Editor** tab, enter the rows and columns.
2. Select the **Validation** tab.
   3. In **Validation Rules** , select the **Set the required number of rows and columns** checkbox.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb8d430e0aa00f5af56fd2d10a5537addb85907aac6383d9ea45d64c89a72b16e731d435972707656cd176c3d34c7650b05?inline=true)
4. In the first dropdown list in the **Rows** section, select a condition:
   * **At least:** Respondents must complete at least the number you set.
   * **At most:** Respondents can complete up to the number you set.
   * **Exactly:** Respondents must answer the exact number of rows that you set.
     * **Between:** Respondents must complete a number within a range. Select the lowest and highest numbers for the range.  
     ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb8a718bc1985d58b3b1ee69816a38017dfd1ac5ea438616d9c4ceeba316ddd8cf683ec0a25f2f55a399e92d0cbe1749a9a?inline=true)  
     ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb876303cc179c1b1dd878d0c6e271fd7d990e1d109b5b31ef41d4e6b973f6aac349884fdf7f49d84327e01aeb4ce3b2bf9?inline=true)
   5. In the second dropdown list in the **Rows** section, select the number of rows. The list starts with **All**, followed by the numbers 1, 2, 3, and so on.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb8afc48a38e8fa0b900e763e546df8dc4ff8155c1a853399420a393dc0b217ee3fb21f9ac7ea2f21e59740afc310033d64?inline=true)
6. Select **Select mandatory rows** checkbox to require specific rows. This option is available when you select a number instead of **All**.
     * Select the **Select Row** dropdown list and choose the rows.  
     ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb834cd0e1bbc2f8a98866a573ec17c5d734cdd18773405b513b0cb1eab1f39445ce2f3462389a5ca82e29f467bdcf68455?inline=true)
   * Repeat to add more rows. Each selected row appears as a tag.
   * To remove a row, select the remove( ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb81e58ffc84e3308091eee1ef5f3c40e2c292eaea3693c47c520666fb256fd0bcd8fd74dfa9da58a8fe66e881c04908a2c?inline=true)) icon on its tag.
7. In the first dropdown list in the **Columns** section, select a condition:
   * **At least:** Respondents must complete at least the number you set.
   * **At most:** Respondents can complete up to the number you set.
   * **Exactly:** Respondents must complete the exact number of columns that you set.
     * **Between:** Respondents must select any number of columns within a range. Select the lowest and highest numbers for the range.  
     ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb8cedd3cd6332e50bda3327ad33546d5c113aef5fb2822dba2d1170239e29171fc9f8fe1a5213d2ffe86ea143400228731?inline=true)
   8. In the second dropdown list in the **Columns** section, select the number of columns. The list starts with **All**, followed by the numbers 1, 2, 3, and so on.  
   ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb828a41653c6212cddce11fa05244c7e843c7e7cbbadecb4c08301249f7603ccca50ffcaad54cf72b3d69a1a0b75a24dc7?inline=true)
9. By default, the rule applies to every respondent, so each respondent must answer the question.
    10. Select **Validate this rule only when answered** to make the question optional. A respondent who skips the question can continue to the next page. A respondent who answers the question must meet the rule that you set.  
    ![Document image](https://desk.zoho.in/galleryDocuments/edbsn2f518ecc8dfb8c6031290be450212bb85ab2d728c383c113e9f77d57d296655127bcf6680148e90d5d02fa6e90193473abcc6d8f8368efbd0cc6ac8787935529?inline=true)

**Example**

A matrix lists five product features as rows and four satisfaction levels as columns. You set **Rows** to **at least 3** and **Columns** to **at least 1**. The respondent must answer at least three features, and must select at least one satisfaction level for each answered feature.

11. In **Display this message if rule fails**, enter the message that respondents see when they dont meet the rule. The default message is "This question is mandatory".
12. Click **Save** .  

**Supported question types:**

* Matrix Choice (Many Answers)
* Matrix Dropdown
* Matrix Grid
* Matrix Textbox  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  
When you select All, respondents must select every row. The Select mandatory rows option is unavailable, because every row is already mandatory.

