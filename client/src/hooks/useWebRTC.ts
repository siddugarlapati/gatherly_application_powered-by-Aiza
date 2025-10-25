import { useEffect, useRef, useState } from 'react';
import { Socket } from 'socket.io-client';

interface PeerConnection {
  peer: RTCPeerConnection;
  stream?: MediaStream;
}

interface UseWebRTCProps {
  socket: Socket | null;
  roomId: string;
  localStream: MediaStream | null;
}

export const useWebRTC = ({ socket, roomId, localStream }: UseWebRTCProps) => {
  const [remoteStreams, setRemoteStreams] = useState<Map<string, MediaStream>>(new Map());
  const peersRef = useRef<Map<string, PeerConnection>>(new Map());

  const createPeerConnection = (userId: string): RTCPeerConnection => {
    const configuration: RTCConfiguration = {
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' }
      ]
    };

    const peer = new RTCPeerConnection(configuration);

    // Add local stream tracks to peer connection
    if (localStream) {
      localStream.getTracks().forEach(track => {
        peer.addTrack(track, localStream);
      });
    }

    // Handle incoming remote stream
    peer.ontrack = (event) => {
      const [remoteStream] = event.streams;
      setRemoteStreams(prev => {
        const newMap = new Map(prev);
        newMap.set(userId, remoteStream);
        return newMap;
      });
    };

    // Handle ICE candidates
    peer.onicecandidate = (event) => {
      if (event.candidate && socket) {
        socket.emit('ice_candidate', {
          to: userId,
          candidate: event.candidate,
          roomId
        });
      }
    };

    // Handle connection state changes
    peer.onconnectionstatechange = () => {
      console.log(`Peer connection state with ${userId}:`, peer.connectionState);
      if (peer.connectionState === 'disconnected' || peer.connectionState === 'failed') {
        handlePeerDisconnect(userId);
      }
    };

    return peer;
  };

  const handlePeerDisconnect = (userId: string) => {
    const peerConnection = peersRef.current.get(userId);
    if (peerConnection) {
      peerConnection.peer.close();
      peersRef.current.delete(userId);
      setRemoteStreams(prev => {
        const newMap = new Map(prev);
        newMap.delete(userId);
        return newMap;
      });
    }
  };

  const createOffer = async (userId: string) => {
    try {
      const peer = createPeerConnection(userId);
      peersRef.current.set(userId, { peer });

      const offer = await peer.createOffer();
      await peer.setLocalDescription(offer);

      if (socket) {
        socket.emit('offer', {
          to: userId,
          offer,
          roomId
        });
      }
    } catch (error) {
      console.error('Error creating offer:', error);
    }
  };

  const handleOffer = async (data: { offer: RTCSessionDescriptionInit; from: string }) => {
    try {
      const peer = createPeerConnection(data.from);
      peersRef.current.set(data.from, { peer });

      await peer.setRemoteDescription(new RTCSessionDescription(data.offer));
      const answer = await peer.createAnswer();
      await peer.setLocalDescription(answer);

      if (socket) {
        socket.emit('answer', {
          to: data.from,
          answer,
          roomId
        });
      }
    } catch (error) {
      console.error('Error handling offer:', error);
    }
  };

  const handleAnswer = async (data: { answer: RTCSessionDescriptionInit; from: string }) => {
    try {
      const peerConnection = peersRef.current.get(data.from);
      if (peerConnection) {
        await peerConnection.peer.setRemoteDescription(new RTCSessionDescription(data.answer));
      }
    } catch (error) {
      console.error('Error handling answer:', error);
    }
  };

  const handleIceCandidate = async (data: { candidate: RTCIceCandidateInit; from: string }) => {
    try {
      const peerConnection = peersRef.current.get(data.from);
      if (peerConnection) {
        await peerConnection.peer.addIceCandidate(new RTCIceCandidate(data.candidate));
      }
    } catch (error) {
      console.error('Error handling ICE candidate:', error);
    }
  };

  useEffect(() => {
    if (!socket) return;

    socket.on('offer', handleOffer);
    socket.on('answer', handleAnswer);
    socket.on('ice_candidate', handleIceCandidate);

    socket.on('room_users', ({ users }: { users: string[] }) => {
      // Create peer connections for new users
      users.forEach(userId => {
        if (userId !== socket.id && !peersRef.current.has(userId)) {
          createOffer(userId);
        }
      });

      // Remove disconnected users
      peersRef.current.forEach((_, userId) => {
        if (!users.includes(userId)) {
          handlePeerDisconnect(userId);
        }
      });
    });

    return () => {
      socket.off('offer', handleOffer);
      socket.off('answer', handleAnswer);
      socket.off('ice_candidate', handleIceCandidate);
      socket.off('room_users');

      // Close all peer connections
      peersRef.current.forEach(({ peer }) => peer.close());
      peersRef.current.clear();
    };
  }, [socket, localStream, roomId]);

  return { remoteStreams };
};
