// app/animations/animations.js
angular.module('alumniApp')
  .animation('.event-card', function() {
    return {
      enter: function(element, done) {
        element.css({ opacity: 0 });
        $(element).animate({ opacity: 1 }, 700, done);
      },
      leave: function(element, done) {
        $(element).animate({ opacity: 0 }, 700, done);
      }
    };
  });
