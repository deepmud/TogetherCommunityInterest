//include the module express
const express = require('express');
const fs = require("fs");


const cookieParser = require("cookie-parser");
var mysql = require("mysql2/promise");

var pool = mysql.createPool({
  connectionLimit: 5,
  host: "127.0.0.1",
  user: "root",
  password: "",
  database: "togetherculture2",
});

const today = new Date();


// Get the year, month, and day components of the date
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0"); // Months are zero-based
const day = String(today.getDate()).padStart(2, "0");
const day2 = String(today.getDate() + 14).padStart(2, "0");
//express() is a function of Express. It is used to create a new Express application
const app = express();
 app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

//set the port
const port = 8082;

//This is a built-in middleware function in Express. 
//It serves static files and is based on serve-static.

// Middleware to parse JSON requests
app.use(express.json());
app.use(express.static("public"));

let session = {
  sessionId: "",
  alerted: "",
  data: {
    id: "",
    username: "",
    fullname: "",
    role_id: "",
    rolename: "",
  },
};

const roles= ["0","administrator","visitor","community member","key access Member","creative workspace member"]
const content_type= ["0","Events","Activities","Educational","Newsletter","Meetings"]
var productslists = "";

    let datas = "";
    let sidebar5 = "";

  const sidebar = ()=>{
    let jj = new Promise((resolve, reject) => {
      if (session.data.username) {
        fs.readFile("./sidebar.html", "utf8", async (err, navbar) => {
      if (err) {
        reject(err);
      } else {
        var navbar1 = '';
        console.log('session.data.role_id',session.data.role_id);
        if (session.data.role_id == 2) {
          //building some html dynamic session
          var data = ` 
          <a href="./dashboard.html" class="nav2a">Dashboard</a>
          <a href="./profile.html?id=${session.data.id}" class="nav2a">My Profile</a>     
          <a href="./membershipplans.html" class="nav2a">Membership</a>
          <a href="./suggestedevents.html" class="nav2a">Suggested Events/Activities</a>`;
           navbar1 = navbar
            .replace(/\{\{sidebar\}\}/g, data);
           
        } else if (session.data.role_id == 1) {
  
         console.log("addddddddddmmm");
          //building some html dynamic session
          var data = `<a href="./dashboard.html" class="nav2a">Dashboard</a>
          <a href="./profile.html?id=${session.data.id}" class="nav2a">My Profile</a>     
          <a href="./membershipplans.html" class="nav2a">Membership</a>
          <a href="./managecontent.html" class="nav2a">Manage Content</a>
          <a href="./createnewmember.html" class="nav2a">Add Member</a>
          <a href="./managemembership.html" class="nav2a">Manage Membership</a>`;
          navbar1 = navbar
          .replace(/\{\{sidebar\}\}/g, data);
        } else if (session.data.role_id == 5 ) {
          
          //building some html dynamic session
          var data = ` <a href="./dashboard.html" class="nav2a">Dashboard</a>
          <a href="./profile.html?id=${session.data.id}" class="nav2a">My Profile</a>     
          <a href="./membershipplans.html" class="nav2a">Membership</a>
          <a href="./managecontent.html" class="nav2a">Manage Content</a>
          <a href="./suggestedevents.html" class="nav2a">Suggested Events/Activities</a>`;

          navbar1 = navbar
          .replace(/\{\{sidebar\}\}/g, data);
       

            }else {
          
              //building some html dynamic session
              var data = ` <a href="./dashboard.html" class="nav2a">Dashboard</a>
              <a href="./profile.html?id=${session.data.id}" class="nav2a">My Profile</a>     
              <a href="./membershipplans.html" class="nav2a">Membership</a>
          <a href="./suggestedevents.html" class="nav2a">Suggested Events/Activities</a>`;

              navbar1 = navbar
              .replace(/\{\{sidebar\}\}/g, data);
           
    
                }
            resolve(navbar1);
          }
        })}
  });
  return jj;
  }


  const header = ()=>{
    let jj = new Promise((resolve, reject) => {
      if (session.data.username) {
        fs.readFile("./header.html", "utf8", async (err, header1) => {
      if (err) {
        reject(err);
      } else {
                //building some html dynamic session
             
               var header2 = header1
                  .replace(/\{\{rolename\}\}/g, session.data.rolename).replace(/\{\{username\}\}/g, session.data.username)
                  console.log('header2',header2);

        resolve(header2)

            }
          }
   )} });
  
   
  return jj;
  }

  


app.get( '/index.html', function(request, response, next){
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./index.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
      
          response.format({
            'text/html': function () {
              response.send(data)
            }})
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});

app.get( '/signup.html', function(request, response, next){
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./signup.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
          response.format({
            'text/html': function () {
              response.send(data)
            }})
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.get( '/signin.html', function(request, response, next){
  parseCookies(request);
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./signin.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        datas = data
        .replace(/\{\{alerted\}\}/g, session.alerted);

          response.format({
            'text/html': function () {
              response.send(datas)
            }})
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.get( '/dashboard.html', function(request, response, next){
  parseCookies(request);
  let contents = '';
  let benefit = '';
  if (session.data.role_id == 2) {
  fs.readFile('./dashboard3.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        var header2 = await header();
        var sidebar2 = await sidebar();

        const [rows, fields] = await pool.execute(
          `SELECT u.id,u.name,u.subject,u.description,u.pdf,u.created_at,pt.name as typename,r.id as authorid,r.firstname,r.lastname FROM content as u INNER JOIN content_type as pt ON pt.id = u.content_type_id INNER JOIN users as r ON r.id = u.user_id WHERE u.content_type_id = 3 ORDER BY created_at DESC;`,
          []
        );
        if (rows.length < 1) {
          contents += "<tr><td>no data available</tr></td>";
      
        }else{
          for (var result of rows) {
      
   
            // Add a table row with the result information
            contents += ` 
         <a href="./content.html?id=${result.id}" class="content" style="text-align:center;">
            <h3>${result.subject}</h3>
            <span style="text-align:left;font-weight:bold">Subject:
            </span><span style="text-align:right;">${result.subject}
            </span>
            <br>
            <br>
            <br>
            <div style="text-align:right; width:100%">${result.firstname}  ${result.lastname}
            </div>
          </a>
            `;
          }
        }


        dashboardintegration = data.replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2).replace(/\{\{contents\}\}/g, contents).replace(/\{\{alerted\}\}/g, session.alerted);;
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          }  catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
}  else if(session.data.role_id == 1) { 
  fs.readFile('./dashboard2.html', "utf8", async (err, data) => {
  if (err) {
    response.status(500).json({ error: 'internal server error' })
  } else {
    try {
      var header2 = await header();
      var sidebar2 = await sidebar();
let AllvisitorCount,AllmemberCount,AllvisitorCountToday,AllmemberrequestCountToday,AllcontentCount,AllContentCountToday='';
      AllvisitorCount = await pool.execute(`SELECT COUNT(id) as count
      FROM users
      WHERE role_id = 2;`);
      
                  // Get all vendors count from the database
                  AllmemberCount = await pool.execute(`SELECT COUNT(id) as count
      FROM users WHERE role_id != 2 or role_id != 1;`);
      
                  // Get all products count from the database
                  AllcontentCount = await pool.execute(`SELECT COUNT(id) as count
      FROM content ;`);
      
                  // Get all clients count created today
                  AllvisitorCountToday =
                    await pool.execute(`SELECT COUNT(id)  as count
      FROM users
      WHERE role_id = 2 AND active = 0 AND MONTH(created_at)=${month} and DAY(created_at)=${day} and YEAR(created_at) = ${year};`);
                  
                  // Get all vendors count created today
                  AllmemberrequestCountToday =
                    await pool.execute(`SELECT COUNT(id) as count
      FROM user_role_upgrade where MONTH(created_at)=${month} and DAY(created_at)=${day} and YEAR(created_at) = ${year};`);
      
                  // Get all products count created today
                  AllContentCountToday =
                    await pool.execute(`SELECT COUNT(id) as count
      FROM  content where MONTH(created_at)=${month} and DAY(created_at)=${day} and YEAR(created_at) = ${year};`);
      
                  console.log("AllProductCountToday.........",AllmemberCount[0][0].count);
                
                


      const [rows, fields] = await pool.execute(
        `SELECT u.id,u.name,u.subject,u.description,u.pdf,u.created_at,pt.name as typename,r.id as authorid,r.firstname,r.lastname FROM content as u INNER JOIN content_type as pt ON pt.id = u.content_type_id INNER JOIN users as r ON r.id = u.user_id WHERE u.content_type_id = 3 ORDER BY created_at DESC;`,
        []
      );
      if (rows.length < 1) {
        contents += "<tr><td>no data available</tr></td>";
    
      }else{
        for (var result of rows) {
    
 
          // Add a table row with the result information
          contents += ` 
       <a href="./content.html?id=${result.id}" class="content" style="text-align:center;">
          <h3>${result.subject}</h3>
          <span style="text-align:left;font-weight:bold">Subject:
          </span><span style="text-align:right;">${result.subject}
          </span>
          <br>
          <br>
          <br>
          <div style="text-align:right; width:100%">${result.firstname}  ${result.lastname}
          </div>
        </a>
          `;
        }
      }

      dashboardintegration = data.replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2).replace(/\{\{contents\}\}/g, contents).replace(/\{\{alerted\}\}/g, session.alerted).replace(/\{\{AVC\}\}/g, AllvisitorCount[0][0].count).replace(/\{\{AMC\}\}/g, AllmemberCount[0][0].count).replace(/\{\{ACC\}\}/g, AllcontentCount[0][0].count).replace(/\{\{TCC\}\}/g, AllContentCountToday[0][0].count).replace(/\{\{TVC\}\}/g, AllvisitorCountToday[0][0].count).replace(/\{\{AUC\}\}/g, AllmemberrequestCountToday[0][0].count);
        response.format({
          'text/html': function () {
            response.send(dashboardintegration)
          }})
         
        } catch (error) {
          response.status(500).json({ error: 'internal server error in code:' + error})
        }
  }
});}else{
  fs.readFile('./dashboard.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        var header2 = await header();
        var sidebar2 = await sidebar();
        await setbenefitused(6);

        const [rows, fields] = await pool.execute(
          `SELECT u.id,u.name,u.subject,u.description,u.pdf,u.created_at,pt.name as typename,r.id as authorid,r.firstname,r.lastname FROM content as u INNER JOIN content_type as pt ON pt.id = u.content_type_id INNER JOIN users as r ON r.id = u.user_id WHERE u.content_type_id = 3 ORDER BY created_at DESC;`,
          []
        );
        if (rows.length < 1) {
          contents += "<tr><td>no data available</tr></td>";
      
        }else{
          for (var result of rows) {
      
   
            // Add a table row with the result information
            contents += ` 
         <a href="./content.html?id=${result.id}" class="content" style="text-align:center;">
            <h3>${result.name}</h3>
            <span style="text-align:left;font-weight:bold">Subject:
            </span><span style="text-align:right;">${result.subject}
            </span>
            <br>
            <br>
            <br>
            <div style="text-align:right; width:100%">${result.firstname}  ${result.lastname}
            </div>
            <div style="text-align:right; width:100%;font-size:11px">${result.created_at.toISOString().split("T")[0]}
            </div>
          </a>
            `;
          }
        }
        const [rows3, fields3] = await pool.execute(
          `SELECT DISTINCT  u.role_benefit_id FROM user_role_benefit as u INNER JOIN role_benefit as pt ON pt.id = u.role_benefit_id INNER JOIN users as r ON r.id = u.user_id WHERE u.user_id = ? and pt.role_id = r.role_id GROUP BY u.role_benefit_id
          ORDER BY MAX(u.created_at) DESC;`,
          [session.data.id]
        );
      
        const [rows4, fields4] = await pool.execute(
          `SELECT benefit,id,role_id FROM  role_benefit WHERE role_id = ? ORDER BY created_at DESC;`,
          [session.data.role_id]
        );

        let usedbenefit= '';
        rows3.forEach(m=>usedbenefit +=`${m.role_benefit_id},`)
for(var i of rows4){

    if(usedbenefit.includes(i.id)){
     benefit += `<li>${i.benefit}<span> <img src="svg/circle-check-regular.svg" alt="My SVG Image"  class="mark">
     <span> </li>` 
    }else{
      benefit += `<li>${i.benefit}<span> <img src="svg/circle-xmark-regular.svg" alt="My SVG Image"  class="mark">
      <span> </li>` 
    }
  }


        dashboardintegration = data.replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2).replace(/\{\{contents\}\}/g, contents).replace(/\{\{alerted\}\}/g, session.alerted).replace(/\{\{benefit\}\}/g, benefit);;
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
}
});


app.get( '/membershipplans.html', function(request, response, next){
  parseCookies(request);
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./membershipplans.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        var header2 = await header();
        var sidebar2 = await sidebar();
        dashboardintegration = data.replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2).replace(/\{\{alerted\}\}/g, session.alerted);
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.get( '/profile.html', function(request, response, next){
  parseCookies(request);
  const { id } = request.query;
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./profile.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        var header2 = await header();
        var sidebar2 = await sidebar();
        
        const [rows, fields] = await pool.execute(
          `SELECT 
          GROUP_CONCAT(pt.name) AS concatenated_names, 
          u.email, u.firstname, u.lastname, u.username, u.address, 
          u.date_of_birth, u.phonenumber, u.gender, u.county, 
          u.city, u.country, u.id, r.name AS role_name, u.interest 
      FROM users AS u 
      INNER JOIN user_content_type_subcription AS uppt ON uppt.user_id = u.id  
      INNER JOIN content_type AS pt ON pt.id = uppt.content_type_id 
      INNER JOIN role AS r ON r.id = u.role_id 
      WHERE u.id = ? 
      GROUP BY u.id, u.email, u.firstname, u.lastname, u.username, u.address, 
          u.date_of_birth, u.phonenumber, u.gender, u.county, u.city, u.country, 
          u.id, r.name, u.interest;
      `,
          [id]
        );
  
        for (let result of rows) {
          // Get the original date of birth
          const formattedDateString =  result.date_of_birth ? result.date_of_birth.toISOString().split("T")[0] : 'null';
          // Get the UTC year, month, and day
          var dob2 = `${result.dateofbirth}`;
          // Store the country, gender, and softwType_id ids
          
          contenttypevalues = "";
          gender_id_check = result.gender;
          softwType_id_check = result.concatenated_names;

          // Store the data
          dashboardintegration = data
            .replace(/\{\{firstname\}\}/g, `${result.firstname}`)
            .replace(/\{\{lastname\}\}/g, `${result.lastname}`)
            .replace(/\{\{interest\}\}/g, `${result.interest}`)
            .replace(/\{\{role\}\}/g, `${result.role_name}`)
  
            .replace(/\{\{username\}\}/g, result.username)
            .replace(/\{\{email\}\}/g, result.email)
            .replace(/\{\{address\}\}/g, result.address)
            .replace(/\{\{county\}\}/g, result.county)
            .replace(/\{\{city\}\}/g, result.city)
            .replace(/\{\{role\}\}/g, result.name)
            .replace(
              /\{\{dateofbirth\}\}/g,
              formattedDateString
            )  .replace(/\{\{gender\}\}/g, result.gender)
            //Replace any occurrences of "{{gender}}" in the input string with the "datas200" replacement string
            
            //Add more replace statements here
            .replace(/\{\{countryOption\}\}/g, result.country)
            //Replace any occurrences of "{{countryOption}}" in the input string with the "datas" replacement string
            
            .replace(/\{\{contenttype\}\}/g, result.concatenated_names)
            .replace(/\{\{phonenumber\}\}/g, result.phonenumber)
            .replace(/\{\{id\}\}/g, result.id).replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2).replace(/\{\{alerted\}\}/g, session.alerted);;
  
          console.log("result.dateofbirth.toString(.split()[0]");
        
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          }} catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.get( '/managecontent.html', function(request, response, next){
  parseCookies(request);
  let contents ='';
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./managecontent.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        var header2 = await header();
        var sidebar2 = await sidebar();
        await setbenefitused(8);

        const [rows, fields] = await pool.execute(
          `SELECT u.id,u.name,u.subject,u.description,u.pdf,u.created_at,u.startdate,u.content_type_id,pt.name as typename,r.id as authorid,r.firstname,r.lastname FROM content as u INNER JOIN content_type as pt ON pt.id = u.content_type_id INNER JOIN users as r ON r.id = u.user_id WHERE r.id = ?  and u.active = true  ORDER BY created_at DESC;`,
          [session.data.id]
        );
        if (rows.length < 1) {
          contents += "<tr><td>no data available</tr></td>";
      
        }else{
          for (var result of rows) {
            let startdate = result.startdate ? result.startdate.toISOString().split("T")[0] : '-';    
   
           
        contents += ` <tr> <td>${result.name}</td>
        <td>${result.firstname} ${result.lastname}</td>
        <td>${result.subject}</td>
        <td>${result.typename}</td>
        ${result.content_type_id == 3 || result.content_type_id == 4 ? '<td>-</td>':  `<td>${startdate} </td>`   }
        <td> ${new Date(result.created_at).toISOString().split("T")[0]}</td>
        ${ result.content_type_id == 3 || result.content_type_id == 4 ?  '<td>-</td>': `<td><a href="./searchmember.html?id=${result.id}&&name=${result.name}&&date=${startdate}"> Check bookings</a></td>`  }
        <td><a href="./removecontent.html?id=${result.id}"> delete content</a></td>
        <td><a href="./content.html?id=${result.id}" > View Detail</a></td>

     </tr>
        `;
      }}
        dashboardintegration = data.replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2).replace(/\{\{table1\}\}/g, contents).replace(/\{\{alerted\}\}/g, session.alerted).replace(/\{\{contenttype\}\}/g, "My contents");;
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.get( '/searchcontents.html', function(request, response, next){
  parseCookies(request);
  const { id } = request.query;

  let contents ='';
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./searchcontents.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        var header2 = await header();
        var sidebar2 = await sidebar();

        const [rows, fields] = await pool.execute(
          `SELECT u.id,u.name,u.subject,u.description,u.pdf,u.created_at,u.startdate,pt.name as typename,r.id as authorid,r.firstname,r.lastname FROM content as u INNER JOIN content_type as pt ON pt.id = u.content_type_id INNER JOIN users as r ON r.id = u.user_id WHERE u.content_type_id = ?  and u.active = true ORDER BY created_at DESC;`,
          [id]
        );
        if (rows.length < 1) {
          contents += "<tr><td>no data available</tr></td>";
      
        }else{
          for (var result of rows) {
            let startdate = result.startdate ? result.startdate.toISOString().split("T")[0] : '-';
   
            // Add a table row with the result information
            contents += ` <tr> <td>${result.name}</td>
            <td>${result.firstname} ${result.lastname}</td>
            <td>${result.subject}</td>
            <td>${result.typename}</td>
            ${id == 3 || id == 4 ? '<td>-</td>':  `<td>${startdate} </td>`   }
            <td> ${new Date(result.created_at).toISOString().split("T")[0]}</td>
            ${ id == 3 || id == 4 ?  '<td>-</td>': `<td><a href="./searchmember.html?id=${result.id}&&name=${result.name}&&date=${startdate}"> Check bookings</a></td>`  }
            <td><a href="./content.html?id=${result.id}" > View Detail</a></td>
         </tr>
            `;
          }
        }
        

        dashboardintegration = data.replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2).replace(/\{\{table1\}\}/g, contents).replace(/\{\{alerted\}\}/g, session.alerted).replace(/\{\{contenttype\}\}/g, content_type[id]).replace(/\{\{id\}\}/g, id);;
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.get( '/searchcontentsday.html', function(request, response, next){
  parseCookies(request);
  const { day } = request.query;

  let contents ='';
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./searchcontents.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        var header2 = await header();
        var sidebar2 = await sidebar();
        let rowse = [];
if(day == 'all'){
  rowse  = await pool.execute(
    `SELECT u.content_type_id,u.id,u.name,u.subject,u.description,u.pdf,u.created_at,u.startdate,pt.name as typename,r.id as authorid,r.firstname,r.lastname FROM content as u INNER JOIN content_type as pt ON pt.id = u.content_type_id INNER JOIN users as r ON r.id = u.user_id  and u.active = true  ORDER BY u.created_at DESC;`,[]
  );
}else{
        rowse = await pool.execute(
          `SELECT u.content_type_id, u.id,u.name,u.subject,u.description,u.pdf,u.created_at,u.startdate,pt.name as typename,r.id as authorid,r.firstname,r.lastname FROM content as u INNER JOIN content_type as pt ON pt.id = u.content_type_id INNER JOIN users as r ON r.id = u.user_id WHERE DATE(u.created_at) = CURDATE()  and u.active = true  ORDER BY u.created_at DESC;`,
          []
        );
      }
      
        if (rowse[0].length < 1) {
          contents += "<tr><td>no data available</tr></td>";
      
        }else{
          for (var result of rowse[0]) {
            let startdate = result.startdate ? result.startdate.toISOString().split("T")[0] : '-';
         
   
            // Add a table row with the result information
            contents += ` <tr> <td>${result.name}</td>
            <td>${result.firstname} ${result.lastname}</td>
            <td>${result.subject}</td>
            <td>${result.typename}</td>
            ${result.content_type_id == 3 || result.content_type_id == 4 ? '<td>-</td>':  `<td>${startdate} </td>`   }
            <td> ${new Date(result.created_at).toISOString().split("T")[0]}</td>
            ${ result.content_type_id == 3 || result.content_type_id == 4 ?  '<td>-</td>': `<td><a href="./searchmember.html?id=${result.id}&&name=${result.name}&&date=${startdate}"> Check bookings</a></td>`  }
            <td><a href="./content.html?id=${result.id}" > View Detail</a></td>
         </tr>
            `;
          }
        }
        

        dashboardintegration = data.replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2).replace(/\{\{table1\}\}/g, contents).replace(/\{\{alerted\}\}/g, session.alerted).replace(/\{\{contenttype\}\}/g, 'All Content').replace(/\{\{id\}\}/g, true);;
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.post("/getData",async (req, res) => {
  let { value1,value3 } = req.body; // Get data from request
  let contents ='';
  value3 = value3 == "{{id}}" ? "_" : value3;
  console.log('value3: ',value3);


  const [rows, fields] = await pool.execute(
    `SELECT 
    u.id, u.name, u.subject, u.description, u.pdf, u.created_at, u.startdate, 
    pt.name as typename, r.id as authorid, r.firstname, r.lastname 
  FROM content AS u 
  INNER JOIN content_type AS pt ON pt.id = u.content_type_id 
  INNER JOIN users AS r ON r.id = u.user_id 
  WHERE u.content_type_id  LIKE ?
  AND (u.name LIKE ? OR u.subject LIKE ? )  and u.active = true 
  ORDER BY u.created_at DESC;`,[ value3, 
    `%${value1}%`, 
    `%${value1}%`]
  );
  await setbenefitused(3);

  if (rows.length < 1) {
    contents += "<tr><td>no data available</tr></td>";

  }else{
    for (var result of rows) {
      let startdate = result.startdate ? result.startdate.toISOString().split("T")[0] : '-';

      // Add a table row with the result information
      contents += ` <tr> <td>${result.name}</td>
      <td>${result.firstname} ${result.lastname}</td>
      <td>${result.subject}</td>
      <td>${result.typename}</td>
      ${value3 == 3 || value3 == 4 ? '<td>-</td>':  `<td>${startdate} </td>`   }
      <td> ${new Date(result.created_at).toISOString().split("T")[0]}</td>
      ${ value3 == 3 || value3 == 4 ?  '<td>-</td>': `<td><a href="./searchmember.html?id=${result.id}&&name=${result.name}&&date=${startdate}"> Check bookings</a></td>`  }
      <td><a href="./content.html?id=${result.id}" > View Detail</a></td>
   </tr>
      `;
    }
  }
  //res.set("Content-Type", "text/html");
  //res.send(contents);
  res.json({ message: contents.trim() }); // Send JSON response
});

app.post("/getuser",async (req, res) => {
  const { value1,value3 } = req.body; 

  // Get data from request
  let contents ='';

  const [rows, fields] = await pool.execute(
    `SELECT r.active ,r.created_at,r.id as userid,r.firstname,r.username,r.lastname,r.email,rr.name as rolename FROM user_book_content as u INNER JOIN content as ptt ON ptt.id = u.content_id  INNER JOIN content_type as pt ON pt.id = ptt.content_type_id INNER JOIN users as r ON r.id = u.user_id INNER JOIN role as rr ON rr.id = r.role_id WHERE u.content_id = ? and (r.firstname LIKE ? or r.lastname LIKE ? or r.email LIKE ?) ORDER BY created_at DESC;`,
    [value3, `%${value1}%`, `%${value1}%`,`%${value1}%`]
  );
  if (rows.length < 1) {
    contents += "<tr><td>no data available</tr></td>";

  }else{
    for (var result of rows) {
      let startdate = result.startdate ? result.startdate.toISOString().split("T")[0] : '-';    

      // Add a table row with the result information
      contents += ` <tr> 
      <td>${result.firstname} ${result.lastname}</td>
      <td>${result.email}</td>
      <td>${result.city}</td>
      <td>${result.gender}</td>
      <td>${result.rolename}</td>
      <td>${result.active}</td>
      <td> ${new Date(result.created_at).toISOString().split("T")[0]}</td>
      <td><a href="./profile.html?id=${result.userid}" > View Detail</a></td>
       
      
   </tr>
      `;
    }
  }
  //res.set("Content-Type", "text/html");
  //res.send(contents);
  res.json({ message: contents.trim() }); // Send JSON response
});


app.post("/getuser2",async (req, res) => {
  const { value1,value3 } = req.body; 

  // Get data from request
  let contents ='';

  const [rows, fields] = await pool.execute(
    `SELECT  uppt.active,uppt.updated_at,uppt.created_at,uppt.id,uppt.city,uppt.firstname,uppt.lastname,uppt.email,uppt.gender,pt.name as rolename2 FROM users as uppt INNER JOIN role as pt ON pt.id = uppt.role_id WHERE uppt.firstname LIKE ? or uppt.lastname LIKE ? or uppt.email LIKE ? ORDER BY created_at DESC;`,
    [`%${value1}%`, `%${value1}%`,`%${value1}%`]
  );
  if (rows.length < 1) {
    contents += "<tr><td>no data available</tr></td>";

  }else{
    for (var result of rows) {
      let startdate = result.startdate ? result.startdate.toISOString().split("T")[0] : '-';    

      // Add a table row with the result information
      contents += ` <tr> 
      <td>${result.firstname} ${result.lastname}</td>
      <td>${result.email}</td>
      <td>${result.city}</td>
      <td>${result.gender}</td>
      <td>${result.rolename}</td>
      <td>${result.active}</td>
      <td> ${new Date(result.created_at).toISOString().split("T")[0]}</td>
      <td><a href="./profile.html?id=${result.userid}" > View Detail</a></td>
       
      
   </tr>
      `;
    }
  }
  //res.set("Content-Type", "text/html");
  //res.send(contents);
  res.json({ message: contents.trim() }); // Send JSON response
});
app.post("/getDatadashbord",async (req, res) => {
  let { value1,value3 } = req.body; // Get data from request
  let contents ='';
  value3 = value3 == "{{id}}" ? "_" : value3;
  console.log('value3: ',value3);

  const [rows, fields] = await pool.execute(
    `SELECT u.id,u.name,u.subject,u.description,u.pdf,u.created_at,pt.name as typename,r.id as authorid,r.firstname,r.lastname FROM content as u INNER JOIN content_type as pt ON pt.id = u.content_type_id INNER JOIN users as r ON r.id = u.user_id 
  WHERE u.content_type_id  LIKE ?
  AND (u.name LIKE ? OR u.subject LIKE ? ) 
  ORDER BY u.created_at DESC;`
  ,[ value3, 
    `%${value1}%`, 
    `%${value1}%`, ]
  );

  await setbenefitused(3);

  if (rows.length < 1) {
    contents += "<tr><td>no data available</tr></td>";

  }else{
    for (var result of rows) {
      
   
      // Add a table row with the result information
      contents += ` 
   <a href="./content.html?id=${result.id}" class="content" style="text-align:center;">
      <h3>${result.name}</h3>
      <span style="text-align:left;font-weight:bold">Subject:
      </span><span style="text-align:right;">${result.subject}
      </span>
      <br>
      <br>
      <br>
      <div style="text-align:right; width:100%">${result.firstname}  ${result.lastname}
      </div>
      <div style="text-align:right; width:100%;font-size:11px">${result.created_at.toISOString().split("T")[0]}  
      </div>
    </a>
      `;
    }
  }
  //res.set("Content-Type", "text/html");
  //res.send(contents);
  res.json({ message: contents.trim() }); // Send JSON response
});

app.get( '/suggestedevents.html', function(request, response, next){
  parseCookies(request);
  const { id } = request.query;

  let contents ='';
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./searchcontents.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        var header2 = await header();
        var sidebar2 = await sidebar();

        const [rows, fields] = await pool.execute(
          `SELECT u.id,u.name,u.subject,u.description,u.pdf,u.created_at,u.startdate,pt.name as typename,r.id as authorid,r.firstname,r.lastname FROM content as u INNER JOIN content_type as pt ON pt.id = u.content_type_id INNER JOIN users as r ON r.id = u.user_id WHERE  u.content_type_id = ? or u.content_type_id = ? or u.content_type_id = ? and startdate >= NOW() ORDER BY created_at DESC;`,
          [1,2,5]
        );
        if (rows.length < 1) {
          contents += "<tr><td>no data available</tr></td>";
      
        }else{
          for (var result of rows) {
            let startdate = result.startdate ? result.startdate.toISOString().split("T")[0] : '-';
   
            // Add a table row with the result information
            contents += ` <tr> <td>${result.name}</td>
            <td>${result.firstname} ${result.lastname}</td>
            <td>${result.subject}</td>
            <td>${result.typename}</td>
            ${id == 3 || id == 4 ? '<td>-</td>':  `<td>${startdate} </td>`   }
            <td> ${new Date(result.created_at).toISOString().split("T")[0]}</td>
            <td>-</td>
            
            <td><a href="./content.html?id=${result.id}" > View Detail</a></td>
         </tr>
            `;
          }
        }
        

        dashboardintegration = data.replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2).replace(/\{\{table1\}\}/g, contents).replace(/\{\{alerted\}\}/g, session.alerted).replace(/\{\{contenttype\}\}/g,"Suggested Events/Activities/meetings");;
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.get( '/managemembership.html', function(request, response, next){
  parseCookies(request);
  let visitors2 = "";
  let visitors = "";
  let upgrade = "";

  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./managemembership.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
  
        const [rows, fields] = await pool.execute(
          `SELECT  * FROM users WHERE role_id = 2 and active = false ORDER BY created_at DESC`,[]
        );
      
        if (rows.length < 1) {
          visitors += "<tr><td>no data available</tr></td>";
      
        }else{
          for (var result of rows) {
      
   
            // Add a table row with the result information
            visitors += ` <tr> <td>${result.username}</td>
            <td> ${new Date(result.created_at).toISOString().split("T")[0]}</td>
            <td>${result.email}</td>
            <td>${result.gender}</td>
            <td> ${result.interest}</td>
              <td><a href="./profile.html?id=${result.id}" > View Detail</a></td>  
              <td><a href="./activatevisitor.html?id=${result.id}" > Accept</a></td> 
            
         </tr>
            `;
          }
        }


        const [rows2, fields2] = await pool.execute(
          `SELECT  uppt.active,uppt.updated_at,uppt.created_at,uppt.id,uppt.city,uppt.firstname,uppt.lastname,uppt.email,uppt.gender,pt.name as rolename2 FROM users as uppt INNER JOIN role as pt ON pt.id = uppt.role_id ORDER BY updated_at DESC `,[]
        );
      
        if (rows2.length < 1) {
          visitors2 += "<tr><td>no data available</tr></td>";
      
        }else{
          for (var result of rows2) {
      
   
            // Add a table row with the result information
            visitors2 += `<tr> <td>${result.firstname} ${result.lastname}</td>
            <td>${result.city}</td>
            <td>${result.email}</td>
            <td>${result.gender}</td>
            <td> ${new Date(result.created_at).toISOString().split("T")[0]}</td>
            <td> ${new Date(result.updated_at).toISOString().split("T")[0]}</td>
            <td>${result.rolename2}</td>
            <td>${result.active}</td>
              <td><a href="./profile.html?id=${result.id}" > View Detail</a></td> 
         </tr>`;
          }
        }





        const [rows1, fields1] = await pool.execute(
          `SELECT  ur.request_id,ur.id,uppt.id as userid,uppt.firstname,uppt.lastname,uppt.email,uppt.gender,ur.created_at,ur.role_name,pt.name as rolename2 FROM user_role_upgrade as ur INNER JOIN users as uppt ON uppt.id = ur.user_id  INNER JOIN role as pt ON pt.id = ur.role_id where ur.active = true ORDER BY created_at DESC`,[]
        );
      
        if (rows1.length < 1) {
          upgrade += "<tr><td>no data available</tr></td>";
      
        }else{
          for (var result of rows1) {
      
   
            // Add a table row with the result information
            upgrade += ` <tr> <td>${result.firstname} ${result.lastname}</td>
            <td>${result.email}</td>
            <td>${result.gender}</td>
            <td> ${new Date(result.created_at).toISOString().split("T")[0]}</td>
            <td>${result.rolename2}</td>
            <td>${result.role_name}</td>


              <td><a href="./profile.html?id=${result.userid}" > View Detail</a></td>  
              <td><a href="./activateupgrade.html?id=${result.id}&&user_id=${result.userid}&&role_id=${result.request_id}" > Accept</a></td> 
              <td><a href="./removeupgrade.html?id=${result.id}" > Decline</a></td> 
            
         </tr>
            `;
          }
        }



        var header2 = await header();
        var sidebar2 = await sidebar();
        dashboardintegration = data.replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2).replace(/\{\{table1\}\}/g, visitors).replace(/\{\{table3\}\}/g, upgrade).replace(/\{\{table2\}\}/g, visitors2).replace(/\{\{alerted\}\}/g, session.alerted);
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});

app.get( '/content.html', function(request, response, next){
  parseCookies(request);
  const { id } = request.query;
  let typeid = '';
  let typeid2 = '';
  let chat = '';
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./content.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        var header2 = await header();
        var sidebar2 = await sidebar();
        
        await setbenefitused(1);

        const [rows1, fields1] = await pool.execute(
          `SELECT u.id,u.message,u.created_at, r.firstname,r.lastname FROM content_chat as u INNER JOIN users as r ON r.id = u.user_id WHERE  u.content_id = ? ;`,
          [id]
        );
        if (rows1.length < 1) {
          chat += "no chat yet";
      
        }else{
        for (let result of rows1) {
          let formattedDateString1 = result.created_at ? result.created_at.toISOString().split("T")[0] : '';
          let formattedDateString2 = result.created_at ? result.created_at.toISOString().split("T")[1].split(".")[0] : '';
          chat += ` <div class="input-group">
          <label for="email" >${result.firstname} ${result.lastname}</label><span> (${formattedDateString1}  ${formattedDateString2})</span>
         <div class="chatmessage"> ${result.message}</div>
      </div>`;
        };
      }
        const [rows, fields] = await pool.execute(
          `SELECT u.startdate,u.id,u.name,u.subject,u.description,u.pdf,u.created_at,pt.name as typename,pt.id as typeid,r.id as authorid,r.firstname,r.lastname FROM content as u INNER JOIN content_type as pt ON pt.id = u.content_type_id INNER JOIN users as r ON r.id = u.user_id WHERE u.id = ?;`,
          [id]
        );
  

        const [rows3, fields3] = await pool.execute( `SELECT * FROM user_book_content WHERE content_id = ? and user_id = ?;`,
        [id,session.data.id]
      );

       
        for (let result of rows) {
          // Get the original date of birth
          const formattedDateString = result.created_at.toISOString().split("T")[0];
          const formattedDateString2 = result.startdate ? result.startdate.toISOString().split("T")[0] : '';

          if(rows3.length > 0){
            if(result.typeid == 1 ||  result.typeid == 2 || result.typeid == 5 ){
              typeid = ` <button type="button" class="signup-btn" style="background-color:gray">Booked</button>`;
              typeid2 = `  <span for="">Date : </span><span for=""> ${formattedDateString2}</span>`;
          }
          }else{
        if(result.typeid == 1 ||  result.typeid == 2 || result.typeid == 5 ){
            typeid = ` <a href="bookattendance.html?id=${result.id}&&ctid=${result.typeid}"><button type="button" class="signup-btn">Book</button></a>`;
            typeid2 = `  <span for="">Date : </span><span for=""> ${formattedDateString2}</span>`;

        }
      }
          // Store the data
          dashboardintegration = data
            .replace(/\{\{name\}\}/g, `${result.name}`)
            .replace(/\{\{subject\}\}/g, `${result.subject}`)
            .replace(/\{\{description\}\}/g, `${result.description}`)
            .replace(/\{\{pdf\}\}/g, `${result.pdf}`)
            .replace(/\{\{chat\}\}/g, `${chat}`)
  
            .replace(/\{\{typename\}\}/g, result.typename) .replace(/\{\{book\}\}/g, typeid)
            .replace(/\{\{firstname\}\}/g, result.firstname)
            .replace(/\{\{lastname\}\}/g, result.lastname)
            .replace(/\{\{authorid\}\}/g, result.authorid)
            .replace(
              /\{\{formattedDateString\}\}/g,
              formattedDateString
            ) 
            .replace(/\{\{id\}\}/g, result.id).replace(/\{\{startdate\}\}/g, typeid2).replace(/\{\{ctid\}\}/g, result.typeid).replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2).replace(/\{\{alerted\}\}/g, session.alerted);;
  
        
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          }
        }  catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});



app.get( '/bookattendance.html', function(request, response, next){
  parseCookies(request);
  const { id , ctid} = request.query; // Extract 'q' parameter
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./index.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        if (id) {
          
          // SQL query to update the user's active status to true
         let sql =  "INSERT INTO user_book_content  (user_id ,content_id,active ) VALUES ?";
          // This function is used to insert a new company into the database
          //  async function insertNewCompany(values, email, password, role_id, active) {
          // Assign the values array to the variables
          values = [
            [
              `${session.data.id}`,
              `${id}`,
               true
            ],
          ];
          
          const [rows1, fields1] = await pool.query(sql, [values]);


          if(ctid=='1' || ctid == '2'){
             await setbenefitused(4);

          }
          if(ctid=='5'){
            await setbenefitused(5);

         }
         
          // Get the alert cookie with a 1 parameter, indicating that the client has been activated successfully
          getAlertCookie(1, "Booking successfully",response);
        }else{
        getAlertCookie(0, "Booking failed",response);

        }
        // var header2 = await header();
        // var sidebar2 = await sidebar();
  response.redirect(`/content.html?id=${id}`);
       
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.get( '/viewmemberBookings.html', function(request, response, next){
  parseCookies(request);
  const { id } = request.query;

  let contents ='';
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./searchcontents.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        var header2 = await header();
        var sidebar2 = await sidebar();

        const [rows, fields] = await pool.execute(
          `SELECT u.id,u.name,u.subject,u.description,u.pdf,u.created_at,u.startdate,pt.name as typename,r.id as authorid,r.firstname,r.lastname  FROM user_book_content as u2  INNER JOIN content as u ON u.id = u2.content_id INNER JOIN content_type as pt ON pt.id = u.content_type_id INNER JOIN users as r ON r.id = u2.user_id  WHERE u.content_type_id = 2 || u.content_type_id = 1 || u.content_type_id = 5 && u2.user_id = ?  ORDER BY created_at DESC;`,
          [id]
        );
        if (rows.length < 1) {
          contents += "<tr><td>no data available</tr></td>";
      
        }else{
          for (var result of rows) {
            let startdate = result.startdate ? result.startdate.toISOString().split("T")[0] : '-';
   
            // Add a table row with the result information
            contents += ` <tr> <td>${result.name}</td>
            <td>${result.subject}</td>
            <td>${result.typename}</td>
            <td>${result.firstname} ${result.lastname}</td>

            ${ id != 3 || id != 4 ?   `<td>${startdate} </td>`  : '-' }
            <td> ${new Date(result.created_at).toISOString().split("T")[0]}</td>
            <td>-</td>
            <td><a href="./content.html?id=${result.id}" > View Detail</a></td>
         </tr>
            `;
          }
        }
        

        dashboardintegration = data.replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2).replace(/\{\{table1\}\}/g, contents).replace(/\{\{alerted\}\}/g, session.alerted).replace(/\{\{contenttype\}\}/g, "My Booked Events and others" );;
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});
app.get( '/searchmember.html', function(request, response, next){
  parseCookies(request);
  let contents = '';

  const { id,name,date } = request.query; // Extract 'q' parameter
  console.log("startdate: ",date);
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./searchmember.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        var header2 = await header();
        var sidebar2 = await sidebar();

        const [rows, fields] = await pool.execute(
          `SELECT r.active ,r.created_at,r.id as userid,r.firstname,r.gender,r.city,r.username,r.lastname,r.email,rr.name as rolename FROM user_book_content as u INNER JOIN content as ptt ON ptt.id = u.content_id  INNER JOIN content_type as pt ON pt.id = ptt.content_type_id INNER JOIN users as r ON r.id = u.user_id INNER JOIN role as rr ON rr.id = r.role_id WHERE u.content_id = ? ORDER BY created_at DESC;`,
          [id]
        );
        if (rows.length < 1) {
          contents += "<tr><td>no data available</tr></td>";
      
        }else{
          for (var result of rows) {
            let startdate = result.startdate ? result.startdate.toISOString().split("T")[0] : '-';    
   
            // Add a table row with the result information
            contents += ` <tr> 
            <td>${result.firstname} ${result.lastname}</td>
            <td>${result.email}</td>
            <td>${result.city}</td>
            <td>${result.gender}</td>
            <td>${result.rolename}</td>
            <td>${result.active}</td>
            <td> ${new Date(result.created_at).toISOString().split("T")[0]}</td>
            <td><a href="./profile.html?id=${result.userid}" > View Detail</a></td>
             
            
         </tr>
            `;
          }
        }


        dashboardintegration = data.replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2).replace(/\{\{table1\}\}/g, contents).replace(/\{\{alerted\}\}/g, session.alerted).replace(/\{\{contentname\}\}/g, name).replace(/\{\{startdate\}\}/g, date) .replace(/\{\{id\}\}/g, id);;
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});

app.get( '/createcontent.html', function(request, response, next){
  parseCookies(request);
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./createcontent.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        let contenttypevalues = '';
        let startdate = '';
        var header2 = await header();
        var sidebar2 = await sidebar();

        await setbenefitused(7);

        if(session.data.role_id == 1) {
          contenttypevalues +=  `  <div class="flex">
          <input type="radio" id="terms" name="terms" required value="1">
          <label for="terms">Event</label>         
    </div>
    <div class="flex">
          <input type="radio" id="terms" name="terms" required value="2">
          <label for="terms">Activity</label>
    </div>
    <div class="flex">
          <input type="radio" id="terms" name="terms" required value="4">
          <label for="terms">Newsletter</label>
    </div>
    
    <div class="flex">
          <input type="radio" id="terms" name="terms" required value="5">
          <label for="terms">Meetings</label>
    </div> `;

    startdate += `<div class="input-group">
    <label for="email">Start Date</label>
    <input type="date" id="dob" name="startdate" min="2025-03-30" required>
</div>
`;
        }else{
          contenttypevalues +=  ` <div class="flex">
          <input type="radio" id="terms" name="terms" required value="3">
          <label for="terms">Education</label>
    </div>`
    
    ;
   
        }
        
        dashboardintegration = data.replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2).replace(/\{\{startdate\}\}/g, startdate).replace(/\{\{typename\}\}/g, contenttypevalues);
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});



app.get( '/createnewmember.html', function(request, response, next){
  parseCookies(request);
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./createnewmember.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        let contenttypevalues = '';
        let startdate = '';
        var header2 = await header();
        var sidebar2 = await sidebar();
     
        
        dashboardintegration = data.replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2);
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.get( '/editprofile.html', function(request, response, next){
  parseCookies(request);
  const { id } = request.query;
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./editprofile.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        var header2 = await header();
        var sidebar2 = await sidebar();
        
        const [rows, fields] = await pool.execute(
          `SELECT GROUP_CONCAT(pt.id)  as concatenated_names,u.email,u.firstname,u.lastname,u.username,u.address,u.date_of_birth,u.phonenumber,u.gender,u.county,u.city,u.country,u.id FROM users as u INNER JOIN user_content_type_subcription as uppt ON uppt.user_id = u.id  INNER JOIN content_type as pt ON pt.id = uppt.content_type_id WHERE u.id = ? GROUP BY u.id, u.email, u.firstname, u.lastname, u.username, u.address, 
          u.date_of_birth, u.phonenumber, u.gender, u.county, u.city, u.country, 
           u.interest;
      `,
          [id]
        );
  
        for (let result of rows) {
          // Get the original date of birth
          const formattedDateString =  result.date_of_birth ? result.date_of_birth.toISOString().split("T")[0] : 'null';

          // Get the UTC year, month, and day
          var dob2 = `${result.dateofbirth}`;
          // Store the country, gender, and softwType_id ids
          
          contenttypevalues = "";
          gender_id_check = result.gender;
          softwType_id_check = result.concatenated_names;

          if (softwType_id_check) {
            var types = softwType_id_check.trim().split(",");
    for( i=1;i< 6;i++){
        if(types.includes(i.toString())){
          contenttypevalues +=  ` <div class="flex">
                  <input type="checkbox" id="terms" name="terms" value="${i}" checked>
                  <label for="terms">${content_type[i]}</label>         
            </div>`;
    console.log('checkeditprofile1', types);

        }else{
          contenttypevalues +=  ` <div class="flex">
          <input type="checkbox" id="terms" name="terms" value="${i}" >
          <label for="terms">${content_type[i]}</label>          
    </div>`;
   
        }
    }
           
   
          // Store the data
          dashboardintegration = data
            .replace(/\{\{firstname\}\}/g, `${result.firstname}`)
            .replace(/\{\{lastname\}\}/g, `${result.lastname}`)
  
            .replace(/\{\{username\}\}/g, result.username)
            .replace(/\{\{email\}\}/g, result.email)
            .replace(/\{\{address\}\}/g, result.address)
            .replace(/\{\{county\}\}/g, result.county)
            .replace(/\{\{city\}\}/g, result.city)
            .replace(
              /\{\{dateofbirth\}\}/g,
              formattedDateString
            )  .replace(/\{\{gender\}\}/g, result.gender)
            //Replace any occurrences of "{{gender}}" in the input string with the "datas200" replacement string
            
            //Add more replace statements here
            .replace(/\{\{countryOption\}\}/g, result.country)
            //Replace any occurrences of "{{countryOption}}" in the input string with the "datas" replacement string
            
            .replace(/\{\{contenttype\}\}/g, contenttypevalues)
            .replace(/\{\{phonenumber\}\}/g, result.phonenumber)
            .replace(/\{\{id\}\}/g, result.id).replace(/\{\{header\}\}/g, header2).replace(/\{\{sidebar\}\}/g, sidebar2);
  
        }
          response.format({
            'text/html': function () {
              response.send(dashboardintegration)
            }})
           
          }} catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});
app.get('/signout', function(request, response, next){
  // __dirname is a Node.js variable that represents the current directory's path. 
  //__dirname + '/printMsgForm.html' is the absolute path to the HTML file.
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./index.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
       deleteCookie(response);
      response.redirect("/index.html");
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.get( '/activatevisitor.html', function(request, response, next){
  parseCookies(request);
  const { id } = request.query; // Extract 'q' parameter
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./index.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        if (id) {
          
          // SQL query to update the user's active status to true
          sql = `UPDATE users SET active = 1
           WHERE id = ${mysql.escape(id)}`;
          // Get the results and fields from the query
          const [rows1, fields1] = await pool.query(sql);
         
          // Get the alert cookie with a 1 parameter, indicating that the client has been activated successfully
          getAlertCookie(1, "visitor have been activated successfully",response);
        }else{
        getAlertCookie(0, "visitor have not activated successfully",response);

        }
        var header2 = await header();
        var sidebar2 = await sidebar();
  response.redirect("/managemembership.html");
       
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.get( '/activateupgrade.html', function(request, response, next){
  parseCookies(request);
  const { id , role_id,user_id} = request.query; // Extract 'q' parameter
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./index.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        if (id) {
          
          // SQL query to update the user's active status to true
          sql = `UPDATE user_role_upgrade SET active = false
           WHERE id = ${mysql.escape(id)}`;
          // Get the results and fields from the query
          const [rows1, fields1] = await pool.query(sql);
         
          sql = `UPDATE users SET role_id = ${role_id}
          WHERE id = ${mysql.escape(user_id)}`;
         // Get the results and fields from the query
         const [rows2, fields2] = await pool.query(sql);
          // Get the alert cookie with a 1 parameter, indicating that the client has been activated successfully
          getAlertCookie(1, "upgrade successfully",response);
        }else{
        getAlertCookie(0, "upgrade failed",response);

        }
        var header2 = await header();
        var sidebar2 = await sidebar();
  response.redirect("/managemembership.html");
       
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.get( '/removeupgrade.html', function(request, response, next){
  parseCookies(request);
  const { id , role_id,user_id} = request.query; // Extract 'q' parameter
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./index.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        if (id) {
          
          await pool.query(
            "delete from user_role_upgrade where id=?",
            [id]
          );
          // Get the alert cookie with a 1 parameter, indicating that the client has been activated successfully
          getAlertCookie(1, "upgrade remove successfully",response);
        }else{
        getAlertCookie(0, "upgrade remove failed",response);

        }
        var header2 = await header();
        var sidebar2 = await sidebar();
  response.redirect("/managemembership.html");
       
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.get( '/removecontent.html', function(request, response, next){
  parseCookies(request);
  const { id } = request.query; // Extract 'q' parameter
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./index.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        if (id) {
          
          await pool.query(
            `UPDATE content SET active = false
           WHERE id = ${mysql.escape(id)}`
          );

          // Get the alert cookie with a 1 parameter, indicating that the client has been activated successfully
          getAlertCookie(1, "content remove successfully",response);
        }else{
        getAlertCookie(0, "content remove failed",response);

        }
        
  response.redirect("/managecontent.html");
       
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});


app.get( '/subscribe.html', function(request, response, next){
  parseCookies(request);
  const { id } = request.query; // Extract 'q' parameter
  //response.sendFile(__dirname + '/printMsgForm.html');\
  fs.readFile('./index.html', "utf8", async (err, data) => {
    if (err) {
      response.status(500).json({ error: 'internal server error' })
    } else {
      try {
        const [rows4, fields1] =  await pool.query("select county from users where id = ?", [session.data.id]);
        if(!rows4[0].county || session.data.role_id == 1){
        await getAlertCookie(0, "subscription failed. try editing your profile, also Please do not upgrade admin ",response);

        }else{
        if (id) {
          
          // SQL query to update the user's active status to true
         let sql =  "INSERT INTO user_role_upgrade  (user_id ,role_id ,request_id ,active,role_name) VALUES ?";
          // This function is used to insert a new company into the database
          //  async function insertNewCompany(values, email, password, role_id, active) {
          // Assign the values array to the variables
          values = [
            [
              `${session.data.id}`,
              `${session.data.role_id}`,
              `${id}`,
               true,
               roles[id]
            ],
          ];
          
          const [rows1, fields1] = await pool.query(sql, [values]);
          
          
          // Get the alert cookie with a 1 parameter, indicating that the client has been activated successfully
          getAlertCookie(1, "subscription successfully, await admin approval",response);
        }else{
        getAlertCookie(0, "subscription failed",response);

        }}
        var header2 = await header();
        var sidebar2 = await sidebar();
  response.redirect("/dashboard.html");
       
           
          } catch (error) {
            response.status(500).json({ error: 'internal server error in code:' + error})
          }
    }
  });
     
});

//////post/////////////////////////

// defines a route handler in an Express application that is triggered when the server receives an HTTP POST request to the "/submit" endpoint. 
//'/submit' is deffined in the html file (see fetch function)
app.post('/signup.html',async (request, response) => {
  try{
  const formData = request.body; //alternative: const { username } = request.body;
console.log(formData)
  const email = formData.email;
  const username = formData.username;
  const password = formData.password;
  const gender = formData.gender;
  const terms = formData.terms.toString();
  const role_id = 2;
  const active = 0;
let idDatas ='';
let sql =
  "INSERT INTO users (username,email,password,gender,interest,role_id,active) VALUES ?";
// This function is used to insert a new company into the database
//  async function insertNewCompany(values, email, password, role_id, active) {
// Assign the values array to the variables
let values = [
  [
    `${username}`,
    `${email}`,
    `${password}`,
    `${gender}`,
    `${terms}`,
    role_id,
   // Assign the active parameter to the active variable
     active,
  ],
];
console.log(values);
console.log("user........");
// }

// Use the pool.query method to execute an SQL query
const [rows1, fields1] = await pool.query(sql, [values]);

const [rows2, fields2] = await pool.execute(
  "SELECT * FROM users WHERE email = ?",
  [email]
);
for (let result of rows2) {
  idDatas += result.id;
  console.log("id: ", idDatas);
}

let sqld =
          "INSERT INTO user_content_type_subcription (content_type_id,user_id,active) VALUES ?";
        // parse the form data to an integer
        // get the user id
        let user_id2 = parseInt(idDatas);
        // create an array of values to insert into the database
        var values2 = [[3, user_id2, true]];

        // execute the query with the values
        const [rows, fields] = await pool.query(sqld, [values2]);
// Log a message to the console
console.log("reg inserted");

  console.log("reg inserted")
  ;  } catch (error) {
    response.status(500).json({ error: 'internal server error in code:' + error})
  }

  // Perform server-side logic (e.g., save to a database)
  // For simplicity, I just send a response echoing the username received
  response.redirect("/signin.html");
});

app.post('/signin.html',async (request, response) => {
  try{
    deleteCookie(response);
  const formData = request.body; //alternative: const { username } = request.body;
console.log(formData)
  const email = formData.email;
  const password = formData.password;
 

  const [rows, fields] = await pool.execute(
    `SELECT  * FROM users WHERE email = ? and password = ?`,
    [email,password]
  );

  if (rows.length < 1) {
    console.log("tadadadadada");

    // Send an alert cookie to the user
   getAlertCookie(0, "Wrong email and password", response);
   
    response.redirect("/signin.html");

  }else{
    
    if(rows[0].role_id == 2 && !rows[0].active){
       // Send an alert cookie to the user
    getAlertCookie(0, "Please await admin approval", response);
   
    response.redirect("/signin.html");
    }else{
   
      //Assign the role name to clientname
      rolename = roles.at(rows[0].role_id);
      fullname = `${rows[0].firstname} ${rows[0].lastname} ` ;
    
    response.cookie("rolename",rolename, { maxAge: 6000000, httpOnly: true });
    response.cookie("fullname", rows[0].fullname, { maxAge: 6000000, httpOnly: true });
    response.cookie("username", rows[0].username, { maxAge: 6000000, httpOnly: true });
    response.cookie("roleid", rows[0].role_id, { maxAge: 6000000, httpOnly: true });
    response.cookie("id", rows[0].id, { maxAge: 6000000, httpOnly: true });
   
  response.redirect("/dashboard.html");
    }
  }
 

    } catch (error) {
    response.status(500).json({ error: 'internal server error in code:' + error})
  }

 
});

app.post('/createcontent.html',async (request, response) => {
  try{
    //{email subject pdf Summary}
  const formData = request.body; //alternative: const { username } = request.body;
console.log(formData)
let date = Date.now();
  const name = formData.name;
  const subject = formData.subject;
  const Summary = formData.Summary;
  const terms = formData.terms.toString();
  const active = 1;
  if(session.data.id == 1){
    date = formData.startdate;
  }
  else{
    date = null;
  }
  

  sql =
  "INSERT INTO content (name,subject,description,user_id,content_type_id,active,startdate) VALUES ?";
// This function is used to insert a new company into the database
//  async function insertNewCompany(values, email, password, role_id, active) {
// Assign the values array to the variables
values = [
  [
    `${name}`,
    `${subject}`,
    `${Summary}`,
    session.data.id,
    `${terms}`,
     active,
     date
  ],
];
console.log(values);
console.log("user........");
// }

// Use the pool.query method to execute an SQL query
const [rows1, fields1] = await pool.query(sql, [values]);

// Log a message to the console
console.log("reg inserted");

  console.log("reg inserted")
  ;  } catch (error) {
    response.status(500).json({ error: 'internal server error in code:' + error})
  }

  // Perform server-side logic (e.g., save to a database)
  // For simplicity, I just send a response echoing the username received
  response.redirect("/managecontent.html");
});

app.post('/editprofile.html',async (request, response) => {
  try{
  const formData = request.body; //alternative: const { username } = request.body;
console.log(formData)
  const username = formData.username;
  const firstname = formData.firstname;
  const lastname = formData.lastname;
  const dob = formData.dob;
  const gender = formData.gender;
  const city = formData.city;
  const county = formData.county;
  const country = formData.country;
  const id = formData.id;
  const phone = formData.phone;
  const address = formData.address;
  const terms = formData.terms;

   let sql = `UPDATE users SET username = ${mysql.escape(
    username
  )}, city = ${mysql.escape(city)}, firstname = ${mysql.escape(
    firstname
  )}, lastname = ${mysql.escape(lastname)}, address = ${mysql.escape(
    address
  )}, gender = ${mysql.escape(gender)}, date_of_birth = ${mysql.escape(
    dob
  )}, country = ${mysql.escape(
    country
  )},  county = ${mysql.escape(
    county
  )},phonenumber = ${mysql.escape(
    phone
  )} WHERE id = ${mysql.escape(id)}`;

  // Execute the query
  const [rows1, fields1] = await pool.query(sql);

  await pool.query(
    "delete from user_content_type_subcription where user_id=?",
    [id]
  );

  for (var form of terms) {
    //let pci = parseInt(form);
   // let userid = parseInt(id);

    var sqld =
          "INSERT INTO user_content_type_subcription (content_type_id,user_id,active) VALUES ?";
        // parse the form data to an integer
        // get the user id
       
        // create an array of values to insert into the database
        var values2 = [[form, id, true]];
        console.log("choice: ", values2);

        // execute the query with the values
        const [rows, fields] = await pool.query(sqld, [values2]);
  }

// Log a message to the console
console.log("reg inserted");

  console.log("reg inserted")
  ;  } catch (error) {
    response.status(500).json({ error: 'internal server error in code:' + error})
  }


  // Perform server-side logic (e.g., save to a database)
  // For simplicity, I just send a response echoing the username received
  response.redirect(`/profile.html?id=${session.data.id}`);
});

app.post('/createnewmember.html',async (request, response) => {
  try{
  const formData = request.body; //alternative: const { username } = request.body;
console.log(formData)
  const email = formData.email;
  const username = formData.username;
  const password = formData.password;
  const gender = formData.gender;
  const terms = 'working';
  const role_id = 2;
  const active = 1;
  const firstname = formData.firstname;
  const lastname = formData.lastname;
  const dob = formData.dob;
  const city = formData.city;
  const county = formData.county;
  const country = formData.country;
  const phone = formData.phone;
  const address = formData.address;
let idDatas ='';
let sql =
  "INSERT INTO users (username,email,password,gender,interest,role_id,active,firstname,lastname,date_of_birth,city,county,country,phonenumber,address) VALUES ?";
// This function is used to insert a new company into the database
//  async function insertNewCompany(values, email, password, role_id, active) {
// Assign the values array to the variables
let values = [
  [
    `${username}`,
    `${email}`,
    `${password}`,
    `${gender}`,
    `${terms}`,
    role_id,
   // Assign the active parameter to the active variable
     active,
     firstname,lastname,dob,city,county,country,phone,address
  ],
];
console.log(values);
console.log("user........");
// }
// Use the pool.query method to execute an SQL query
const [rows1, fields1] = await pool.query(sql, [values]);

const [rows2, fields2] = await pool.execute(
  "SELECT * FROM users WHERE email = ?",
  [email]
);
for (let result of rows2) {
  idDatas += result.id;
  console.log("id: ", idDatas);
}

let sqld =
          "INSERT INTO user_content_type_subcription (content_type_id,user_id,active) VALUES ?";
        // parse the form data to an integer
        // get the user id
        let user_id2 = parseInt(idDatas);
        // create an array of values to insert into the database
        var values2 = [[3, user_id2, true]];

        // execute the query with the values
        const [rows, fields] = await pool.query(sqld, [values2]);
// Log a message to the console
console.log("reg inserted");

  console.log("reg inserted")
  ;  } catch (error) {
    response.status(500).json({ error: 'internal server error in code:' + error})
  }

  // Perform server-side logic (e.g., save to a database)
  // For simplicity, I just send a response echoing the username received
  response.redirect("/dashboard.html");
});


app.post('/chat.html',async (request, response) => {
  try{
    //{email subject pdf Summary}
  const formData = request.body; //alternative: const { username } = request.body;
console.log(formData)
  const id = formData.productid;
  const chat = formData.chat;
  const active = true;

  await setbenefitused(2);

  sql =
  "INSERT INTO content_chat (user_id,content_id,message,active) VALUES ?";
// This function is used to insert a new company into the database
//  async function insertNewCompany(values, email, password, role_id, active) {
// Assign the values array to the variables
values = [
  [
    `${session.data.id}`,
    `${id}`,
    chat,
   // Assign the active parameter to the active variable
     active,
  ],
];
console.log(values);
console.log("user........");
// }

// Use the pool.query method to execute an SQL query
const [rows1, fields1] = await pool.query(sql, [values]);

// Log a message to the console
console.log("chat inserted");

  ;  } catch (error) {
    response.status(500).json({ error: 'internal server error in code:' + error})
  }
  response.redirect(`/content.html?id=${request.body.productid}`);
})

async function setbenefitused(id){
  if (id) {
          
    // SQL query to update the user's active status to true
   let sql =  "INSERT INTO user_role_benefit   (user_id ,role_benefit_id  ,active) VALUES ?";
    // This function is used to insert a new company into the database
    //  async function insertNewCompany(values, email, password, role_id, active) {
    // Assign the values array to the variables
    values = [
      [
        `${session.data.id}`,
        `${id}`,
         true,
      ],
    ];
    
    const [rows1, fields1] = await pool.query(sql, [values]);
   
    // Get the alert cookie with a 1 parameter, indicating that the client has been activated successfully
   
  }
  return;
}

// Function to parse cookies from the request object
function parseCookies(req) {
  // Set the session data with the cookies
  session.data.username =  req.cookies.username;
  session.data.fullname = req.cookies.fullname;
  session.data.id = req.cookies.id;
  session.data.role_id = req.cookies.roleid;
  session.data.rolename = req.cookies.rolename;
  // Get the alertedid and alertedvalue cookies
  var alertedid = req.cookies.alertedid;
  var alertedvalue = req.cookies.alertedvalue;
  // Log the alertedvalue to the console
  console.log('proCommunity',alertedvalue);
  // Return the cookies object
  if (alertedvalue) {
    // If the alertedid is 0, set the session alert with an error message
    if (alertedid === "0") {
      //for error message
      session.alerted = ` <div style="margin: 2px auto;background: white;padding: 20px;border-radius: 8px;width: 350px;text-align: center;z-index: 2;"><div style=" background-color: yellow;border: 2px solid rgba(234, 236,240, 1);" >
     <div class="" style="background-color: rgb(385, 452, -56); padding: 10px; color:black">
    <div class="colnotifc" style="text-align: center;font-weight: bold;" >
       Error Message:
    </div>
    
     <div>
       ${alertedvalue}
       
     </div>
     </div>
     </div>
    </div>`;
    // Otherwise, set the session alert with a success message
    } else {
      //for success message
      session.alerted = `<div style="margin: 2px auto;background: white;padding: 20px;border-radius: 8px;width: 350px;text-align: center;z-index: 2;"><div style=" background-color: green;border: 2px solid rgba(234, 236,240, 1);" >
      <div class="" style="background-color: rgb(195, 452, -56); padding: 10px;color:black">
      <div class="colnotifc" style="text-align: center;font-weight: bold;" >
       Success Message:
      </div>
    
     <div>
       ${alertedvalue}
      
     </div>
     </div>
     </div>
    </div>`;
    }
  // If there is no alertedvalue, set the session alert to an empty string
  }else{
    session.alerted=""
  }
  // Return the session object
  return ;
}

//to create alert message for success and error message
//This function sets two cookies, 'alertedid' and 'alertedvalue', with the given status and message, respectively, and a maxAge of 1000 milliseconds
async function getAlertCookie(status, message, response)  {

  //Set the 'alertedid' cookie with the given status and a maxAge of 1000 milliseconds
  response.cookie('alertedid',status, { maxAge: 1000, httpOnly: true });
  //Set the 'alertedvalue' cookie with the given message and a maxAge of 1000 milliseconds
  response.cookie('alertedvalue',message, { maxAge: 1000, httpOnly: true });

  //Return nothing
  return ;
}

//This function deletes all cookies
async function deleteCookie(res)  {
  //Clears the username cookie
  res.clearCookie("username");
  //Clears the alerted cookie
  res.clearCookie("alerted");
  //Clears the alertedid cookie
  res.clearCookie("alertedid");
  //Clears the alertedvalue cookie
  res.clearCookie("alertedvalue");
  //Clears the fullname cookie
  res.clearCookie("fullname");
  //Clears the rolename cookie
  res.clearCookie("rolename");
  //Clears the roleid cookie
  res.clearCookie("roleid");
 
  //Clears the id cookie
  res.clearCookie("id");
  return ;
}

app.listen(port, () => {
  console.log(`proCommunity Server is running on http://localhost:${port}/index.html`);
});


