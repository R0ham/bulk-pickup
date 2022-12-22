# Department of Public Works | Bulk Pickup Application
Application intended for use by the City of Troy Department of Public Works (DPW) to manage and fulfill bulk pickup trash/brush requests. Built by a team of RPI students during Fall 2022 as part of a course.

The application is only available on the internal City of Troy government network on allowed devices.

Production URL: https://dpw.troyny.gov


## Technical Documentation

### Understanding this repository
----------------------------------
'main'


### Remote server
----------------------------------
| Software Requirements                       |
|---------------------------------------------|
|Node 18.12.1 LTS                             |
|Node MSSQL module (*npm install mssql*)      |
|Node ExpressJS module (*npm install express*)|
|Node Dotenv module (*npm install dotenv*)    |
|SQL Server 2019                              |
|SQL Server Management Studio                 |
|IIS                                          |

###### Configuring SQL logins
*For SQL server admins, additional logins can be configured by right-clicking on the Security folder in the Object Pane*


### Setting up a local environment
---------------------------------
###### Installing Node modules
- The application uses Node 18.12.1 LTS as middleware and can be installed from the https://www.nodejs.org website. 
The required Node modules are used to form connections to the SQL database used to store submitted form data.
NPM is used to install the required modules. Node modules can be installed by navigating to the application's 
folder in a Powershell or command prompt window and running the `npm install` command. This will install all modules 
used in the application.

****An .env file that contains a valid database username, database password, and server name must be configured in the 
application's root folder for the mssql module to work. To access to the env file, the Node dotenv module is required.
No additional steps are required if the npm i command is used following the installing node modules instructions.***


###### Running the application
- IIS is needed to host and run the application outside of the localhost. The file containing the NodeJS code for 
the application is called 'index.js'. To run the application using Powershell or the command prompt, in the 
same folder location run the `node index.js` command.

*Node will run continuously until: the Powershell/command prompt window running the node command is closed,
the host machine is shut down, or a critical error (e.g. SQL database is not accessible via the mssql module)
occurs. Node can be restarted using the 'Running the application' steps for Node.*


###### Accessing the SQL Database
- The application uses SQL Server as the backend for all submitted form data.
To access the SQL database, users will need to login to SQL Server Management Studio. Both can be installed
from https://www.microsoft.com/en-us/sql-server/sql-server-downloads (SQL Server on premise). For login, the
server type is 'database engine'. If the server name is not known, it should be acquired by contacting the 
DPW IT department. The authentication type is 'Mixed authentication'. Login info is provided by the DPW IT
department. Once connected to the server, in the object explorer pane, click the databases folder to access 
the bulkDPW database. This database contains all necessary information for the backend.




