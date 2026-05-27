import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { JitsiMeeting } from '@jitsi/react-sdk';
import { FaCircleArrowLeft, FaVideo, FaPhoneSlash } from 'react-icons/fa6';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { joinSession, endSession } from '../controllers/appointment_sessions.controller';
import { motion } from 'framer-motion';
export default function SessionRoom() {
  const navigate = useNavigate();
  const { sessionId } = useParams();

  const jitsiApiRef = useRef(null);

  const [meetingLink, setMeetingLink] = useState('');
  const [sessionStatus, setSessionStatus] = useState('');
  const [joinLoading, setJoinLoading] = useState(true);
  const [endLoading, setEndLoading] = useState(false);
  const [endSuccess, setEndSuccess] = useState(null);
  const [error, setError] = useState('');

  // Join the session as soon as this page opens.
  useEffect(() => {
    let alive = true;

    const loadSession = async () => {
      try {
        setJoinLoading(true);
        setError('');

        const data = await joinSession(sessionId);

        if (!alive) return;

        setMeetingLink(data.meeting_link);
        setSessionStatus(data.status);
      } catch (err) {
        console.error('Failed to join session:', err);
        if (alive) {
          setError(extractErrorMessage(err));
        }
      } finally {
        if (alive) setJoinLoading(false);
      }
    };

    if (sessionId) loadSession();

    return () => {
      alive = false;
    };
  }, [sessionId]);

  // Turn the backend meeting URL into JitsiMeeting props.
  const jitsiConfig = useMemo(() => {
    if (!meetingLink) return null;

    try {
      const url = new URL(meetingLink);
      const roomName = url.pathname.split('/').filter(Boolean).pop();

      return {
        domain: url.hostname,
        roomName,
      };
    } catch {
      return null;
    }
  }, [meetingLink]);

  const handleEndSession = useCallback(async () => {
    try {
      setEndLoading(true);
      setError('');

      const response = await endSession(sessionId);

      // stop jitsi
      jitsiApiRef.current?.executeCommand?.('hangup');

      // show success popup data
      setEndSuccess(response);

      // wait 3 seconds then navigate
      setTimeout(() => {
        navigate('/appointments');
      }, 3000);
    } catch (err) {
      console.error('Failed to end session:', err);
      setError(extractErrorMessage(err));
    } finally {
      setEndLoading(false);
    }
  }, [sessionId, navigate]);

  const extractErrorMessage = (err) => {
    return (
      err?.response?.data?.error?.message?.[0] ||
      err?.response?.data?.error?.message ||
      err?.message ||
      'Unable to join session right now.'
    );
  };

  if (joinLoading) {
    return (
      <PageLayout>
        <div className="min-h-[70vh] flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="mx-auto w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            <p className="text-sm text-muted-foreground">Joining session...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (error && !meetingLink) {
    return (
      <PageLayout>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="min-h-[70vh] flex items-center justify-center">
            <div className="max-w-md w-full rounded-3xl border bg-card p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <h2 className="text-xl font-semibold text-foreground">Session unavailable</h2>
              </div>

              <p className="text-sm text-muted-foreground">{error}</p>

              <div className="mt-6 flex gap-3">
                <Button variant="outline" onClick={() => navigate(-1)}>
                  Go Back
                </Button>
                <Button variant="lavender" onClick={() => navigate('/appointments')}>
                  View Appointments
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      {endSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-6 shadow-xl max-w-sm w-full text-center"
          >
            <div className="text-green-600 text-xl font-semibold">{endSuccess.message}</div>

            <div className="text-sm text-muted-foreground mt-2">Status: {endSuccess.status}</div>

            <div className="mt-4 text-xs text-gray-400">Redirecting in 3 seconds...</div>
          </motion.div>
        </div>
      )}
      <div className="space-y-4">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-primary/10">
            <FaCircleArrowLeft className="w-7 h-7 text-foreground" />
          </button>

          <div className="text-right">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Session Room</h2>
            <p className="text-sm text-muted-foreground">
              Status: <span className="font-medium text-foreground">{sessionStatus || '—'}</span>
            </p>
          </div>
        </div>

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Session shell */}
        <div className="rounded-3xl overflow-hidden border bg-black shadow-xl">
          <div className="flex items-center justify-between px-4 py-3 bg-card border-b">
            <div>
              <p className="text-sm font-semibold text-foreground">Jitsi Meeting</p>
              <p className="text-xs text-muted-foreground">Embedded inside your React shell</p>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => window.location.reload()}
                className="rounded-full"
              >
                Reconnect
              </Button>

              <Button
                variant="destructive"
                onClick={handleEndSession}
                disabled={endLoading}
                className="rounded-full"
              >
                <FaPhoneSlash className="mr-2" />
                {endLoading ? 'Ending...' : 'End Session'}
              </Button>
            </div>
          </div>

          <div className="min-h-[70vh] bg-black">
            {jitsiConfig && (
              <JitsiMeeting
                domain={jitsiConfig.domain}
                roomName={jitsiConfig.roomName}
                configOverwrite={{
                  startWithAudioMuted: false,
                  startWithVideoMuted: false,
                  prejoinPageEnabled: false,
                  disableDeepLinking: true,
                }}
                interfaceConfigOverwrite={{
                  DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
                }}
                userInfo={{
                  displayName: 'SootheU Participant',
                }}
                onApiReady={(externalApi) => {
                  jitsiApiRef.current = externalApi;
                }}
                onReadyToClose={() => {
                  // Fired when Jitsi is ready to close.
                  navigate('/appointments');
                }}
                getIFrameRef={(iframeRef) => {
                  iframeRef.style.width = '100%';
                  iframeRef.style.height = '70vh';
                  iframeRef.style.border = '0';
                }}
              />
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
