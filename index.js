const studentInfo = {
    id:'NA-526941', 
    name: "Tunazzina Parvin",      
    birthMonth: 12,               
    favoriteColor: "Black"      
};
      
console.log(` ${studentInfo.name}'s Task Manager `);
console.log(`ID: ${studentInfo.id} , Birth Month: ${studentInfo.birthMonth}, Favorite Color: ${studentInfo.favoriteColor}`);

class Task {
    constructor(title, description, createdDate,dueDate, category,priority = 3) {
        this.id ='NA-526941'+Date.now()+Math.random(),
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.completed = false;
         this.createdDate = new Date(createdDate);
        this.dueDate = new Date(dueDate);
        this.category = category;
    }
}

let tasks = [];


function createTask(title, description, createdDate, dueDate, category, priority = 3) {
    const task = new Task(title, description,createdDate, dueDate, category, priority);
    tasks.push(task);
    console.log(`Task created: "${task.title}"`);
    return task;
}

const task1 = createTask('Project Report', 'Report for Web Dev', "2025-03-12","2025-03-30", "Study", 2);
const task2 = createTask('Prepare for Exams', `Exam prep by ${studentInfo.name}`, "2025-08-05","2025-10-05", "Study", 1);
const task3 = createTask('Grocery Shopping', `Grocery list by ${studentInfo.name}`,"2025-07-05", "2025-07-07", "Personal");
const task4 = createTask("Birthday Party Planning", `Plan with ${studentInfo.name}'s friends`, "2025-12-09","2025-12-16", "Event", 4);
const task5 = createTask("Tour planning", 'Annual tour', "2025-11-20","2025-12-20", "Personal", 3);

task1.completed = true; 
task2.completed = true; 
task4.completed = true;

function displayTasks(tasks) {
   tasks.forEach(task => {
       console.log(`Task ID: ${task.id}
        Title: ${task.title}
        Description: ${task.description}
        Status: ${task.completed ? "Completed" : "Pending"}
        Created:${task.createdDate.toDateString()}
        Due: ${task.dueDate.toDateString()}
        Category: ${task.category}`);
   });
}

displayTasks(tasks);

function deleteTask(taskId) {
    tasks = tasks.filter((task) => {
       return task.id !== taskId});
    console.log(`${taskId} task deleted`);

}

deleteTask(task3.id); 

const calculateTasksPercentage = () => {
    let completed = 0;
    let pending = 0;
    let totaltask = tasks.length;  
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].completed) {
            completed++;   
        } else {
            pending++;     
        }
    }

    const completedPercentage = (completed / totaltask) * 100;
    const pendingPercentage = (pending / totaltask) * 100;
    console.log(`Completed: ${completedPercentage}%`);
    console.log(`Pending: ${pendingPercentage}%`);
};

calculateTasksPercentage();



function showBirthMonthTasks() {
    tasks.forEach(task => {
        if (task.createdDate.getMonth() + 1 === studentInfo.birthMonth) {
            console.log(`${task.title} was created in ${task.createdDate.toDateString()})`);
        }
    });
}
showBirthMonthTasks();

function saveTasksToStorage() {
    return new Promise((resolve) => {
  
        setTimeout(() => {
            console.log(`Tasks saved successfully after ${studentInfo.birthMonth * 100}ms`);
            resolve(tasks);
        }, studentInfo.birthMonth * 100);
    });
}

saveTasksToStorage()
.then((data)=>{
    console.log(data);
})

.catch (() =>{
        console.error("Error loading tasks:", error);
    });















