import Sound from 'react-native-sound';

const InvalidTemp = () => {
  var whoosh = new Sound(require('../assets/sounds/invalid.mp3'), (error, sound) => {
    if (error) {
      console.log('failed to load the sound', error);
      return;
    }
    // Play the sound with an onEnd callback
    whoosh.play(success => {
      if (success) {
        whoosh.release();
        console.log('successfully finished playing');
      } else {
        console.log('playback failed due to audio decoding errors');
      }
    });
  });
};

const SuccessTemp = () => {
  var whoosh = new Sound(require('../assets/sounds/success.mp3'), (error, sound) => {
    if (error) {
      console.log('failed to load the sound', error);
      return;
    }
    // Play the sound with an onEnd callback
    whoosh.play(success => {
      if (success) {
        whoosh.release();
        console.log('successfully finished playing');
      } else {
        console.log('playback failed due to audio decoding errors');
      }
    });
  });
};

export {
  InvalidTemp,
  SuccessTemp,
};
