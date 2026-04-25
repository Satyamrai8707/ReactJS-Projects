import React from 'react';
import Header from '../Others/Header';
import TaskListNumber from '../Others/TaskListNumber';
import TaskList from '../TaskList/TaskList';

const EmployeeDashboard = () => {
    return (
        <div style={{padding:10, backgroundColor: "#1C1C1C", height : "100vh"}}>
            <Header />
            <TaskListNumber />
            <TaskList />
        </div>
    );
}

export default EmployeeDashboard;
