function startPlayback() {
  // Finish recording if the user clicks Play while recording.
  if (isRecording) {
    endRecord();
  }

  if (recordedNotes.length === 0) {
    console.log("Record some notes first");
    return;
  }

  const transport = Tone.getTransport();

  // Stop the Transport and reset its playback position to zero.
  transport.stop();
  transport.seconds = 0;

  // Dispose of the previous Part so repeated Play clicks do not stack sequences.
  if (playbackPart !== null) {
    playbackPart.dispose();
  }

  // Use each saved event's time to schedule its note; pass Tone's callback time to the synth.
  playbackPart = new Tone.Part((time, event) => {
    synth.triggerAttackRelease(event.note, event.duration, time);
  }, recordedNotes);

  playbackPart.loop = false;
  playbackPart.start(0);

  transport.start();
}