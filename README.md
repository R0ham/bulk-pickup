# Bulk Pickup Application - Technical Documentation
Application intended for use by the City of Troy Department of Public Works (DPW) to manage and fulfill bulk pickup trash/brush requests. Built by a team of RPI students during Fall 2022 as part of a course.

The application is only available on the internal City of Troy government network on allowed devices.

production URL: https://dpw.troyny.gov

| Software Requirements                       |
|---------------------------------------------|
|Node 18.12.1 LTS                             |
|Node MSSQL module (*npm install mssql*)      |
|Node ExpressJS module (*npm install express*)|
|Node Dotenv module (*npm install dotenv*)    |
|SQL Server 2019                              |
|SQL Server Management Studio                 |
|Internet Information Services (IIS)          |

----------------------------------
### Understanding this repository
----------------------------------
**main** is the staging branch for all development work

**stable** is the production branch used by the remote server

1. When working on a new feature create a branch off of *main*.
2. When finished developing the feature, submit a pull request.
3. Once the pull request is approved, merge the new feature into *main*.
4. Test and ensure the application is working correctly.
5. Merge updated *main* into *stable* when ready to push to production. (Full steps outlined below).

----------------------------------
### Local Environment
---------------------------------

#### First time set-up
--

###### Clone the GitHub repository, download GitBash or GitHub Desktop, etc.
Extensive online guides are available. Look up how to setup a local environment for a GitHub repository for more info.

###### Installing Node modules
The application uses Node 18.12.1 LTS as middleware and can be installed from the https://www.nodejs.org website. The required Node modules are used to form connections to the SQL database used to store submitted form data. NPM is used to install the required modules. Node modules can be installed by navigating to the application's folder in a Powershell or command prompt window and running the `npm install` command. This will install all modules used in the application.

###### Create an .env file
An `.env` file that contains a valid database username, database password, and server name must be configured in the application's root folder for the mssql module to work. To access to the env file, the Node dotenv module is required. No additional steps are required if the `npm install` command is used following the installing node modules instructions.

An `.env.example` is provided as a template.

#### Regular use
--

###### Running the application
The file containing the NodeJS server-side code for the application is called 'index.js'. To run the application using Powershell or the command prompt, in the same folder location run the `node index.js` command. In a browser window, navigating to `localhost:3000` will open the application.

*Node will run continuously until: the Powershell/command prompt window running the node command is closed,
the host machine is shut down, or a critical error (e.g. SQL database is not accessible via the mssql module)
occurs. Node can be restarted using the 'Running the application' steps for Node.*

To restart, quit the running process by using the command `^C`. Then start the application again with `node index.js`.

###### Accessing the SQL Database
The application uses SQL Server as the backend for all submitted form data. To access the SQL database, users will need to login to SQL Server Management Studio. Both can be installed from https://www.microsoft.com/en-us/sql-server/sql-server-downloads (SQL Server on premise). For login, the server type is 'database engine'. If the server name is not known, it should be acquired by contacting the Troy BIS department. The authentication type is 'Mixed authentication'. Login info is provided by the Troy BIS department. Once connected to the server, in the object explorer pane, click the databases folder to access the bulkDPW database. This database contains all necessary information for the backend.

----------------------------------
### Remote webserver
----------------------------------

###### Gaining Access
name: troydpwservice

Please consult Troy BIS (Bureau of Information Systems) department for further login information.

###### Description
The SQL database and actual hosting of the production site is provided through the remote webserver. How does this work? Essentially the NodeJS server is mapped to IIS which is configured to host the application on the production URL.

###### Configuring SQL logins
*For SQL server admins, additional logins can be configured by right-clicking on the Security folder in the Object Pane*

###### Releasing to production
1. Fetch and pull any commits on the **stable** branch.
2. Restart the node server (interrupt and start the running process in Powershell / command prompt).
3. (optional) Restart the IIS server.

----------------------------------
### Description of the application
----------------------------------
This is a single-page application that uses Javascript (JS), jQuery, Cascading Style Sheets (CSS), HTML, and several additional front-end / back-end packages.

Description of the major files:
- `index.html` is the homepage of the application
- `index.js` is the server-side JS (i.e., backend or NodeJS)
- `public/app.js` is the client-side JS (i.e., frontend JS)
- `public/app.css` is the client-side styling (i.e., frontend CSS)

Comments in the code provide more in-depth detail, but the major functions are described below. The functions build on each other in a modular way to minimize rework required when changes need to be made.

###### NAVBAR / MODE SWITCHES
Using the tabs at the top of the page, a user can switch to a different 'page' or a different 'mode'. Specific elements are hidden or shown based on a user's selection.

Pages include create, search, and export. Modes include trash and brush.

A user's selection is saved (so when a reload happens, the user sees the same page/mode as before) using cookies / local session storage.

###### VIEW
Using the Tabulator package, and a JSON data object received from the backend, a consistent table view is displayed on all pages of the site. This table allows for filtering, sorting (by clicking on header columns), pagination, etc. Table events are also used to implement other features of the site.

An incomplete/complete toggle is also present. When clicked, a filter to the table is applied and the table's status message is updated.

For more info go to: https://tabulator.info/

###### CREATE
Using the form, a user can create a new request. Input validation is present in some fields to ensure better data quality. In some cases, fields will allow null values but will error out when incomplete values are given.

Input masking for the phone number is also present through a package called Inputmask (https://github.com/RobinHerbots/Inputmask). This allows for easier entry (digits are automatically capped and reorganized in '(123) 456-7890' format).

Inputted data is sent to the backend where it is checked for SQL injection attacks, and summarily passed to the SQL database as an 'insert'. Once this is complete, a VIEW request is triggered and data reloads into the table on the frontend.

###### EDIT
When a table row is clicked, a Tabulator click event is triggered. This event displays the EDIT page, which draws from the CREATE form. The same fields, format, input validation, etc. are maintained. The only difference is that existing data is populated into the form.

When the edit button is clicked a request similar to CREATE is fired to the backend. Upon completion, a VIEW request is fired.

###### DELETE
A button for DELETE is present on the EDIT page. When the delete button is clicked, a DELETE request is fired which deletes the entry from the SQL database. Upon completion, a VIEW request is fired.

###### SEARCH
When a query is entered and submitted on the SEARCH page, the query is passed to the backend. Using a backend package called ElasticLunr (http://elasticlunr.com/), the query is compared against a pre-built search index. Any matches are passed back to the frontend as a JSON object. This object is parsed, and matching rows of the table are displayed. The status message of the table also updates.

###### EXPORT
On the EXPORT page, when a zone or a date scheduled are changed, the table filters to show relevant results. These filters stack with each other and with the incomplete/complete toggle. This means adjusting any one of the three filters will yield more relevant results. The status message of the table also updates correspondingly.

Any data in the current table can be converted to a PDF when the EXPORT button is clicked. When clicked, a PDF with a page per request is downloaded. Note: EXPORT can only print what is currently visible - in other words, it will print at a maximum the current 'page size' of the table. This can be adjusted at the bottom row of the table.

This feature is enabled by the package html2pdf.js (https://ekoopmans.github.io/html2pdf.js/).

----------------------------------
### Future recommendations
----------------------------------

edit should only trigger when a change has been made to the existing data

view can be made more performant, 

export from a request EDIT?

database includes past data, 



