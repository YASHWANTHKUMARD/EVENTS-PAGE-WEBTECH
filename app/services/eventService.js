// app/services/eventService.js
angular.module('alumniApp')
  .service('eventService', function() {
    var events = [
      {
        title: "Alumni Meetup 2025",
        date: new Date(2025, 7, 20),
        location: "Chennai",
        description: "Annual alumni reunion and networking event.",
        type: "reunion"
      },
      {
        title: "Career Talk Series",
        date: new Date(2025, 10, 3),
        location: "Zoom",
        description: "Talks by successful alumni about career paths.",
        type: "seminar"
      }
    ];

    this.getEvents = function() {
      return events;
    };
  });
