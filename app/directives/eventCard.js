// app/directives/eventCard.js
angular.module('alumniApp')
  .directive('eventCard', function() {
    return {
      restrict: 'E',
      scope: {
        event: '='
      },
      template: `
        <div class="event-card" ng-animate="'fade'">
          <h3>{{event.title}}</h3>
          <p><strong>Date:</strong> {{event.date | date:'mediumDate'}}</p>
          <p><strong>Location:</strong> {{event.location}}</p>
          <p><strong>Type:</strong> {{event.type | uppercase}}</p>
          <p>{{event.description}}</p>
        </div>
      `
    };
  });
