// app/services/eventFactory.js
angular.module('alumniApp')
  .factory('eventFactory', function() {
    return {
      createEvent: function(title, date, location, description, type) {
        return {
          title: title,
          date: date,
          location: location,
          description: description,
          type: type
        };
      }
    };
  });
