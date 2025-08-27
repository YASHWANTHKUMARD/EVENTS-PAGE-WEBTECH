// app/filters/eventFilters.js
angular.module('alumniApp')
  .filter('upcomingEvents', function() {
    return function(events) {
      const today = new Date();
      return events.filter(e => new Date(e.date) >= today);
    };
  });
