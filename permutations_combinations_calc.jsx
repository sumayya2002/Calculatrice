import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export default function PermCombCalculator() {
  const [nPerm, setNPerm] = useState("");
  const [rPerm, setRPerm] = useState("");
  const [resultPerm, setResultPerm] = useState(null);
  const [errorPerm, setErrorPerm] = useState("");

  const [nComb, setNComb] = useState("");
  const [rComb, setRComb] = useState("");
  const [resultComb, setResultComb] = useState(null);
  const [errorComb, setErrorComb] = useState("");

  function factorial(num) {
    num = Math.floor(num);
    if (num < 0) return NaN;
    if (num === 0 || num === 1) return 1;
    let res = 1;
    for (let i = 2; i <= num; i++) res *= i;
    return res;
  }

  function calculatePerm() {
    setErrorPerm("");
    setResultPerm(null);

    if (nPerm === "" || rPerm === "") {
      setErrorPerm("Please enter both n and r.");
      return;
    }

    const n = Number(nPerm);
    const r = Number(rPerm);

    if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0) {
      setErrorPerm("n and r must be non-negative integers.");
      return;
    }
    if (r > n) {
      setErrorPerm("Error: r cannot be greater than n.");
      return;
    }

    const perm = factorial(n) / factorial(n - r);
    setResultPerm({ value: perm, n, r });
  }

  function calculateComb() {
    setErrorComb("");
    setResultComb(null);

    if (nComb === "" || rComb === "") {
      setErrorComb("Please enter both n and r.");
      return;
    }

    const n = Number(nComb);
    const r = Number(rComb);

    if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0) {
      setErrorComb("n and r must be non-negative integers.");
      return;
    }
    if (r > n) {
      setErrorComb("Error: r cannot be greater than n.");
      return;
    }

    const comb = factorial(n) / (factorial(r) * factorial(n - r));
    setResultComb({ value: comb, n, r });
  }

  const MathFraction = ({ numerator, denominator }) => (
    <div className="inline-block text-center align-middle">
      <div className="text-lg font-semibold">{numerator}</div>
      <div className="mx-auto w-36 border-t border-gray-700 my-2"></div>
      <div className="text-sm md:text-base break-words">{denominator}</div>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-[#caf0f8] to-[#ade8f4] p-6">
      <motion.h1
        className="text-3xl font-bold mb-6 text-gray-800"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Permutations & Combinations Calculator
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        {/* Permutations */}
        <Card className="shadow-xl bg-white rounded-xl">
          <CardContent className="p-6 space-y-4">
            <h2 className="text-xl font-semibold text-center text-gray-800">Permutation Calculator (nPr)</h2>

            <div className="space-y-2">
              <label className="font-semibold text-gray-700">Enter n (total items):</label>
              <Input
                type="number"
                value={nPerm}
                onChange={(e) => setNPerm(e.target.value.replace(/^0+(?=\d)/, ""))}
                placeholder="e.g. 5"
              />
            </div>

            <div className="space-y-2">
              <label className="font-semibold text-gray-700">Enter r (items chosen):</label>
              <Input
                type="number"
                value={rPerm}
                onChange={(e) => setRPerm(e.target.value.replace(/^0+(?=\d)/, ""))}
                placeholder="e.g. 3"
              />
            </div>

            <Button className="w-full bg-[#00b4d8] text-white hover:bg-[#0096c7]" onClick={calculatePerm}>Calculate Permutation</Button>

            {errorPerm && <div className="mt-4 text-sm text-red-600">{errorPerm}</div>}

            {resultPerm && (
              <motion.div className="mt-4 p-4 bg-gray-100 rounded-xl shadow-md text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="font-semibold mb-2 text-gray-800">nPr = {resultPerm.value.toLocaleString()}</p>
                <div className="flex justify-center">
                  <MathFraction numerator={`${resultPerm.n}!`} denominator={`(${resultPerm.n} - ${resultPerm.r})!`} />
                </div>
              </motion.div>
            )}
          </CardContent>
        </Card>

        {/* Combinations */}
        <Card className="shadow-xl bg-white rounded-xl">
          <CardContent className="p-6 space-y-4">
            <h2 className="text-xl font-semibold text-center text-gray-800">Combination Calculator (nCr)</h2>

            <div className="space-y-2">
              <label className="font-semibold text-gray-700">Enter n (total items):</label>
              <Input
                type="number"
                value={nComb}
                onChange={(e) => setNComb(e.target.value.replace(/^0+(?=\d)/, ""))}
                placeholder="e.g. 5"
              />
            </div>

            <div className="space-y-2">
              <label className="font-semibold text-gray-700">Enter r (items chosen):</label>
              <Input
                type="number"
                value={rComb}
                onChange={(e) => setRComb(e.target.value.replace(/^0+(?=\d)/, ""))}
                placeholder="e.g. 3"
              />
            </div>

            <Button className="w-full bg-[#00b4d8] text-white hover:bg-[#0096c7]" onClick={calculateComb}>Calculate Combination</Button>

            {errorComb && <div className="mt-4 text-sm text-red-600">{errorComb}</div>}

            {resultComb && (
              <motion.div className="mt-4 p-4 bg-gray-100 rounded-xl shadow-md text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="font-semibold mb-2 text-gray-800">nCr = {resultComb.value.toLocaleString()}</p>
                <div className="flex justify-center">
                  <MathFraction numerator={`${resultComb.n}!`} denominator={`${resultComb.r}! × (${resultComb.n} - ${resultComb.r})!`} />
                </div>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </div>

      <footer className="mt-6 text-sm text-gray-600">Made with ❤️ using React & TailwindCSS</footer>
    </div>
  );
}
