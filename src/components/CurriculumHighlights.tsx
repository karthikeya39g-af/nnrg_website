"use client";
import React from "react";

export default function CurriculumHighlights() {
  return (
    <>
      {/* CURRICULUM */}
      <section id="curriculum" className="w-full py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/3">
              <h2 className="text-4xl font-extrabold text-brand-black mb-6">Curriculum Highlights</h2>
              <p className="text-gray-600 mb-8">
                Following the R25 Regulations, our curriculum ensures students acquire a strong foundation in mathematics, programming, and analytical thinking.
              </p>
              <div className="space-y-4">
                <div className="p-4 border-l-4 border-brand-red bg-brand-red/5 rounded-r-xl">
                  <h4 className="font-bold text-brand-red">Python & Data Structures</h4>
                  <p className="text-sm text-gray-600">Core foundations for AI and Data analysis.</p>
                </div>
                <div className="p-4 border-l-4 border-brand-purple bg-brand-purple/5 rounded-r-xl">
                  <h4 className="font-bold text-brand-purple">Machine Learning</h4>
                  <p className="text-sm text-gray-600">Regression, Decision Trees, and Clustering.</p>
                </div>
                <div className="p-4 border-l-4 border-brand-blue bg-brand-blue/5 rounded-r-xl">
                  <h4 className="font-bold text-brand-blue">Big Data Analytics</h4>
                  <p className="text-sm text-gray-600">Hadoop, Spark, and Distributed Computing.</p>
                </div>
              </div>
            </div>

            <div className="md:w-2/3 glass-card rounded-3xl p-8 border border-gray-100">
              <h3 className="text-2xl font-bold mb-6 text-brand-black">Skills & Career Paths</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 border-b pb-2">Technical Skills</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Data Collection & Cleaning</li>
                    <li>• Statistical Analysis</li>
                    <li>• Predictive Analytics</li>
                    <li>• Business Intelligence</li>
                    <li>• Data Visualization</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 border-b pb-2">Careers</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Data Scientist</li>
                    <li>• Data Analyst</li>
                    <li>• ML Engineer</li>
                    <li>• Data Engineer</li>
                    <li>• BI Analyst</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
