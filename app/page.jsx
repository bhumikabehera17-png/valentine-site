import React, { useState } from "react"; import { motion } from "framer-motion"; import { Button } from "@/components/ui/button"; import { Card, CardContent } from "@/components/ui/card";

export default function ValentinePage() { const [accepted, setAccepted] = useState(false); const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

const moveNoButton = () => { const randomX = Math.floor(Math.random() * 200) - 100; const randomY = Math.floor(Math.random() * 200) - 100; setNoPosition({ x: randomX, y: randomY }); };

const musicEmbed = ( <iframe style={{ borderRadius: "12px" }} src="https://open.spotify.com/embed/track/REPLACE_WITH_TUM_SE_LINK" width="100%" height="80" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" ></iframe> );

// Floating hearts component const FloatingHearts = () => ( <div className="absolute inset-0 overflow-hidden pointer-events-none"> {[...Array(12)].map((_, i) => ( <motion.div key={i} className="absolute text-pink-300 text-2xl" initial={{ y: "100%", x: Math.random() * window.innerWidth, opacity: 0.4, }} animate={{ y: "-10%", opacity: [0.4, 0.8, 0.4], }} transition={{ duration: 6 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 5, }} > 💗 </motion.div> ))} </div> );

// Sparkle effect component const Sparkles = () => ( <div className="absolute inset-0 overflow-hidden pointer-events-none"> {[...Array(15)].map((_, i) => ( <motion.div key={i} className="absolute text-purple-300 text-xl" initial={{ opacity: 0, scale: 0, x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight, }} animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0], }} transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 5, }} > ✨ </motion.div> ))} </div> );

return ( <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-pink-200 to-purple-200 p-6 overflow-hidden"> <FloatingHearts /> <Sparkles />

<Card className="w-full max-w-md shadow-2xl rounded-2xl bg-pink-50/90 backdrop-blur border border-purple-200 z-10">
    <CardContent className="p-8 text-center">
      <div className="mb-6">{musicEmbed}</div>

      {!accepted ? (
        <>
          <motion.h1
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="text-3xl font-bold mb-6 text-purple-700"
          >
            💖 Will You Be My Valentine? 💖
          </motion.h1>

          <div className="flex justify-center gap-6 mt-6 relative">
            <Button
              className="text-lg px-6 py-3 rounded-2xl bg-purple-300 hover:bg-purple-400 text-white"
              onClick={() => setAccepted(true)}
            >
              Yes 💘
            </Button>

            <motion.div
              animate={{ x: noPosition.x, y: noPosition.y }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <Button
                className="text-lg px-6 py-3 rounded-2xl bg-pink-300 hover:bg-pink-400 text-white"
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
              >
                No 🙈
              </Button>
            </motion.div>
          </div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold mb-4 text-purple-700">
            YAYYY!! 🎉💞
          </h2>
          <p className="text-lg text-purple-600">
            You just made this the sweetest day ever! 🍫🌸
          </p>
          <motion.div
            className="text-5xl mt-6"
            animate={{ rotate: [0, 10, -10, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            💗
          </motion.div>
        </motion.div>
      )}
    </CardContent>
  </Card>
</div>

); }
