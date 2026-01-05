import React from "react"

const Footer = () => {
  return (
    <footer className="relative bg-black py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">

        <div className="space-y-3 text-center sm:text-left">
          <h3 className="text-xl font-bold">HAXCHAIN</h3>
          <p className="text-cyber-muted">
            A secure digital evidence integrity and audit platform built for trust, transparency, and legality.
          </p>
        </div>

        <div className="text-center sm:text-left">
          <h4 className="font-semibold mb-3">Platform</h4>
          <ul className="space-y-2 text-cyber-muted">
            <li>Features</li>
            <li>Workflow</li>
            <li>Security</li>
            <li>Audit Logs</li>
          </ul>
        </div>

        <div className="text-center sm:text-left">
          <h4 className="font-semibold mb-3">Use Cases</h4>
          <ul className="space-y-2 text-cyber-muted">
            <li>Law Enforcement</li>
            <li>Cyber Crime Units</li>
            <li>Corporate Legal</li>
            <li>Forensics Teams</li>
          </ul>
        </div>

        <div className="text-center sm:text-left">
          <h4 className="font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-cyber-muted break-all">
            <li>support@haxchain.io</li>
            <li>security@haxchain.io</li>
            <li className="text-xs">© 2025 HAXCHAIN</li>
          </ul>
        </div>

      </div>
    </footer>
  )
}

export default Footer
