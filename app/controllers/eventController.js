// app/controllers/eventController.js
angular.module('alumniApp')
  .controller('eventController', function(eventService, eventFactory) {
    var vm = this;

    // Load all events
    vm.events = eventService.getEvents();

    // Add new event (sample only)
    vm.addSampleEvent = function() {
      const newEvent = eventFactory.createEvent(
        "Mentorship Meet",
        new Date(2025, 11, 10),
        "Online",
        "A mentorship program for current students.",
        "webinar"
      );
      vm.events.push(newEvent);
    };
  });
