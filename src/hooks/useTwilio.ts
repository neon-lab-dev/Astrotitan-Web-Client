/* eslint-disable @typescript-eslint/no-explicit-any */
// hooks/useTwilio.ts
import { useEffect, useRef, useState } from 'react';
import { connect, createLocalTracks, LocalAudioTrack, Room } from 'twilio-video';

interface UseTwilioProps {
  token: string;
  roomName: string;
  onConnected?: () => void;
  onDisconnected?: () => void;
  onError?: (error: any) => void;
}

export const useTwilio = ({ token, roomName, onConnected, onDisconnected, onError }: UseTwilioProps) => {
  const [room, setRoom] = useState<Room | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [localAudioTrack, setLocalAudioTrack] = useState<LocalAudioTrack | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const roomRef = useRef<Room | null>(null);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);

  // ✅ Create audio element for remote audio
  useEffect(() => {
    const audio = document.createElement('audio');
    audio.autoplay = true;
    audio.style.display = 'none';
    document.body.appendChild(audio);
    audioElementRef.current = audio;
    console.log('🎵 Audio element created:', audio);

    return () => {
      if (audioElementRef.current) {
        document.body.removeChild(audioElementRef.current);
        audioElementRef.current = null;
      }
    };
  }, []);

  // Connect to room
  const connectToRoom = async () => {
    if (!token || !roomName) {
      console.error('❌ Token or room name missing');
      return;
    }

    if (isConnected || isConnecting) {
      console.log('⚠️ Already connected or connecting');
      return;
    }

    console.log('🔑 Token:', token.substring(0, 50) + '...');
    console.log('🏠 Room Name:', roomName);
    setIsConnecting(true);

    try {
      // ✅ Microphone permission
      console.log('🎤 Checking microphone permission...');
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach(track => track.stop());
        console.log('✅ Microphone permission granted');
      } catch (permError: any) {
        console.error('❌ Microphone permission denied:', permError);
        if (onError) onError(new Error('Microphone access denied. Please allow microphone access.'));
        setIsConnecting(false);
        return;
      }

      // ✅ Create local audio track
      console.log('🎤 Creating local audio track...');
      const tracks = await createLocalTracks({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
        video: false,
      });

      const audioTrack = tracks.find(track => track.kind === 'audio') as LocalAudioTrack;
      if (audioTrack) {
        setLocalAudioTrack(audioTrack);
        console.log('✅ Audio track created successfully');
      } else {
        console.error('❌ No audio track created');
        setIsConnecting(false);
        return;
      }

      // ✅ Connect to the room
      console.log('🔗 Connecting to room:', roomName);
      const room = await connect(token, {
        name: roomName,
        tracks: tracks,
        dominantSpeaker: true,
      });

      console.log('✅ Connected to room!');
      console.log('👥 Participants in room:', room.participants.size);
      
      roomRef.current = room;
      setRoom(room);
      setIsConnected(true);
      setIsConnecting(false);

      // ✅ Attach local audio
      if (audioTrack) {
        console.log('🎵 Local audio track ready:', {
          isEnabled: audioTrack.isEnabled,
          isStarted: audioTrack.isStarted,
        });
      }

      // ✅ **FIX: Attach remote audio tracks properly**
      room.participants.forEach((participant) => {
        console.log('👤 Existing participant:', participant.identity);
        
        // ✅ Attach all audio tracks from this participant
        participant.audioTracks.forEach((trackPublication) => {
          const track = trackPublication.track;
          if (track && track.kind === 'audio') {
            console.log('🎵 Found audio track from existing participant:', participant.identity);
            
            // ✅ Attach to the hidden audio element
            if (audioElementRef.current) {
              try {
                track.attach(audioElementRef.current);
                console.log('✅ Audio track attached to element');
              } catch (err) {
                console.error('Error attaching track:', err);
              }
            }
            
            // ✅ Also attach to default audio output
            try {
              track.attach();
              track.enable();
              console.log('✅ Audio track enabled');
            } catch (err) {
              console.error('Error attaching track to default:', err);
            }
          }
        });
      });

      // ✅ Event: New participant connected - Attach their audio
      room.on('participantConnected', (participant) => {
        console.log('👤 New participant connected:', participant.identity);
        
        // ✅ Wait a moment for tracks to be published
        setTimeout(() => {
          participant.audioTracks.forEach((trackPublication) => {
            const track = trackPublication.track;
            if (track && track.kind === 'audio') {
              console.log('🎵 Attaching audio track from new participant:', participant.identity);
              
              if (audioElementRef.current) {
                try {
                  track.attach(audioElementRef.current);
                  console.log('✅ Audio track attached to element');
                } catch (err) {
                  console.error('Error attaching track:', err);
                }
              }
              
              try {
                track.attach();
                track.enable();
                console.log('✅ Audio track enabled');
              } catch (err) {
                console.error('Error attaching track to default:', err);
              }
            }
          });
        }, 500);
      });

      // ✅ Event: Track added - CRITICAL FIX
      room.on('trackAdded', (track, participant, trackPublication) => {
        console.log('🎵 Track added event:', {
          kind: track.kind,
          participant: participant?.identity,
          isEnabled: track.isEnabled,
          isSubscribed: trackPublication?.isSubscribed,
        });
        
        if (track.kind === 'audio') {
          console.log('🔊 Audio track added! Attaching...');
          
          // ✅ Attach to the hidden audio element
          if (audioElementRef.current) {
            try {
              track.attach(audioElementRef.current);
              console.log('✅ Audio track attached to element');
            } catch (err) {
              console.error('Error attaching track to element:', err);
            }
          }
          
          // ✅ Also attach to default audio output
          try {
            track.attach();
            track.enable();
            console.log('✅ Audio track attached to default and enabled');
          } catch (err) {
            console.error('Error attaching track to default:', err);
          }

          // ✅ Force audio to play (for Chrome autoplay policy)
          if (audioElementRef.current) {
            audioElementRef.current.play().catch((err) => {
              console.warn('⚠️ Autoplay blocked. User interaction required.');
            });
          }
        }
      });

      // ✅ Event: Track removed
      room.on('trackRemoved', (track, participant) => {
        console.log('🎵 Track removed:', track.kind, 'from:', participant?.identity);
        if (track.kind === 'audio') {
          try {
            track.detach();
          } catch (err) {
            console.error('Error detaching track:', err);
          }
        }
      });

      // ✅ Event: Track enabled/disabled
      room.on('trackEnabled', (track) => {
        console.log('✅ Track enabled:', track.kind);
      });

      room.on('trackDisabled', (track) => {
        console.log('❌ Track disabled:', track.kind);
      });

      // ✅ Event: Disconnected
      room.on('disconnected', (room) => {
        console.log('📞 Disconnected from room:', room.name);
        setIsConnected(false);
        setRoom(null);
        setIsConnecting(false);
        if (audioElementRef.current) {
          audioElementRef.current.srcObject = null;
        }
        if (onDisconnected) onDisconnected();
      });

      // ✅ Event: Error
      room.on('error', (error: any) => {
        console.error('❌ Room error:', error);
        if (onError) onError(error);
      });

      if (onConnected) onConnected();
      console.log('✅ Successfully connected to room:', room.name);
      
    } catch (error: any) {
      console.error('❌ Failed to connect to room:', error);
      setIsConnecting(false);
      if (onError) onError(error);
    }
  };

  // Disconnect from room
  const disconnect = () => {
    console.log('📞 Disconnecting from room...');
    if (roomRef.current) {
      roomRef.current.disconnect();
      roomRef.current = null;
      setRoom(null);
      setIsConnected(false);
      setIsConnecting(false);
    }

    if (localAudioTrack) {
      localAudioTrack.stop();
      setLocalAudioTrack(null);
    }

    if (audioElementRef.current) {
      audioElementRef.current.srcObject = null;
    }
    console.log('✅ Disconnected');
  };

  // Mute/Unmute
  const toggleMute = () => {
    if (localAudioTrack) {
      if (isMuted) {
        console.log('🔊 Unmuting audio');
        localAudioTrack.unmute();
        setIsMuted(false);
      } else {
        console.log('🔇 Muting audio');
        localAudioTrack.mute();
        setIsMuted(true);
      }
    } else {
      console.warn('⚠️ No audio track to mute/unmute');
    }
  };

  // ✅ Check audio status (debug)
  const checkAudioStatus = () => {
    if (localAudioTrack) {
      console.log('🎵 Local audio status:', {
        isEnabled: localAudioTrack.isEnabled,
        isStarted: localAudioTrack.isStarted,
        isMuted: isMuted,
      });
    }
    if (room) {
      console.log('📊 Room status:', {
        connected: isConnected,
        participants: room.participants.size,
      });
      room.participants.forEach((participant) => {
        console.log('👤 Participant:', participant.identity);
        participant.audioTracks.forEach((trackPub) => {
          const track = trackPub.track;
          if (track) {
            console.log('  🎵 Audio track:', {
              kind: track.kind,
              isEnabled: track.isEnabled,
              isStarted: track.isStarted,
              isAttached: track.isAttached,
            });
          }
        });
      });
    }
    if (audioElementRef.current) {
      console.log('🎵 Audio element:', {
        srcObject: !!audioElementRef.current.srcObject,
        muted: audioElementRef.current.muted,
        paused: audioElementRef.current.paused,
        volume: audioElementRef.current.volume,
      });
    }
  };

  // ✅ Debug: Log audio element state
  useEffect(() => {
    if (audioElementRef.current) {
      console.log('🎵 Audio element created:', audioElementRef.current);
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      console.log('🧹 Cleaning up Twilio hook');
      disconnect();
    };
  }, []);

  return {
    connectToRoom,
    disconnect,
    toggleMute,
    isConnected,
    isConnecting,
    isMuted,
    room,
    localAudioTrack,
    checkAudioStatus,
  };
};