"use strict";

var employees = [{
  id: 1,
  name: 'John Smith',
  position: 'Developer'
}, {
  id: 2,
  name: 'Jane Doe',
  position: 'Designer'
}, {
  id: 3,
  name: 'Bob Johnson',
  position: 'Manager'
}];
var App = function App() {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, "Employee List"), /*#__PURE__*/React.createElement("ul", null, employees.map(function (emp) {
    return /*#__PURE__*/React.createElement("li", {
      key: emp.id
    }, emp.name, " - ", emp.position);
  })));
};
ReactDOM.render(/*#__PURE__*/React.createElement(App, null), document.getElementById('root'));4