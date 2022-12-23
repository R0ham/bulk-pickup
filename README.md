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
A single-page application, 



###### VIEW



###### CREATE



###### EDIT



###### DELETE



###### SEARCH



###### EXPORT




----------------------------------
### Future recommendations
----------------------------------





