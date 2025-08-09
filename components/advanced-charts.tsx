"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import * as d3 from "d3"

interface AdvancedChartsProps {
  plantId: string
}

export function AdvancedCharts({ plantId }: AdvancedChartsProps) {
  const [activeChart, setActiveChart] = useState("multiline")

  return (
    <div className="space-y-6">
      <Tabs value={activeChart} onValueChange={setActiveChart}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="multiline">Líneas Múltiples</TabsTrigger>
          <TabsTrigger value="heatmap">Heatmap</TabsTrigger>
          <TabsTrigger value="scatter">Scatter Plot</TabsTrigger>
          <TabsTrigger value="bars">Barras</TabsTrigger>
          <TabsTrigger value="gauge">Medidores</TabsTrigger>
          <TabsTrigger value="treemap">Treemap</TabsTrigger>
        </TabsList>

        <TabsContent value="multiline">
          <MultiLineChart plantId={plantId} />
        </TabsContent>

        <TabsContent value="heatmap">
          <HeatmapChart plantId={plantId} />
        </TabsContent>

        <TabsContent value="scatter">
          <ScatterPlot plantId={plantId} />
        </TabsContent>

        <TabsContent value="bars">
          <BarChart plantId={plantId} />
        </TabsContent>

        <TabsContent value="gauge">
          <GaugeCharts plantId={plantId} />
        </TabsContent>

        <TabsContent value="treemap">
          <TreemapChart plantId={plantId} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function MultiLineChart({ plantId }: { plantId: string }) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()

    // Generate sample data
    const data = Array.from({ length: 24 }, (_, i) => ({
      hour: i,
      power: Math.sin((i * Math.PI) / 12) * 50 + 50 + Math.random() * 10,
      efficiency: Math.sin((i * Math.PI) / 12) * 30 + 70 + Math.random() * 5,
      temperature: Math.sin((i * Math.PI) / 12) * 15 + 25 + Math.random() * 3,
    }))

    const margin = { top: 20, right: 80, bottom: 40, left: 50 }
    const width = 800 - margin.left - margin.right
    const height = 400 - margin.top - margin.bottom

    const g = svg
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    // Scales
    const xScale = d3.scaleLinear().domain([0, 23]).range([0, width])

    const yScale = d3.scaleLinear().domain([0, 100]).range([height, 0])

    // Line generators
    const powerLine = d3
      .line<any>()
      .x((d) => xScale(d.hour))
      .y((d) => yScale(d.power))
      .curve(d3.curveMonotoneX)

    const efficiencyLine = d3
      .line<any>()
      .x((d) => xScale(d.hour))
      .y((d) => yScale(d.efficiency))
      .curve(d3.curveMonotoneX)

    const temperatureLine = d3
      .line<any>()
      .x((d) => xScale(d.hour))
      .y((d) => yScale(d.temperature))
      .curve(d3.curveMonotoneX)

    // Add axes
    g.append("g").attr("transform", `translate(0,${height})`).call(d3.axisBottom(xScale))

    g.append("g").call(d3.axisLeft(yScale))

    // Add lines
    g.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#3b82f6")
      .attr("stroke-width", 2)
      .attr("d", powerLine)

    g.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#ef4444")
      .attr("stroke-width", 2)
      .attr("d", efficiencyLine)

    g.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#10b981")
      .attr("stroke-width", 2)
      .attr("d", temperatureLine)

    // Add legend
    const legend = g.append("g").attr("transform", `translate(${width + 10}, 20)`)

    const legendData = [
      { color: "#3b82f6", label: "Potencia" },
      { color: "#ef4444", label: "Eficiencia" },
      { color: "#10b981", label: "Temperatura" },
    ]

    legendData.forEach((item, i) => {
      const legendRow = legend.append("g").attr("transform", `translate(0, ${i * 20})`)

      legendRow.append("line").attr("x1", 0).attr("x2", 15).attr("stroke", item.color).attr("stroke-width", 2)

      legendRow
        .append("text")
        .attr("x", 20)
        .attr("y", 0)
        .attr("dy", "0.35em")
        .style("font-size", "12px")
        .text(item.label)
    })
  }, [plantId])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Métricas Múltiples - Últimas 24 Horas</CardTitle>
      </CardHeader>
      <CardContent>
        <svg ref={svgRef} className="w-full h-auto" />
      </CardContent>
    </Card>
  )
}

function HeatmapChart({ plantId }: { plantId: string }) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()

    // Generate sample heatmap data (efficiency by hour and day)
    const days = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]
    const hours = Array.from({ length: 24 }, (_, i) => i)

    const data: any[] = []
    days.forEach((day, dayIndex) => {
      hours.forEach((hour) => {
        data.push({
          day: dayIndex,
          hour,
          value: Math.sin((hour * Math.PI) / 12) * 30 + 50 + Math.random() * 20,
        })
      })
    })

    const margin = { top: 50, right: 50, bottom: 50, left: 50 }
    const width = 800 - margin.left - margin.right
    const height = 300 - margin.top - margin.bottom

    const g = svg
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    // Scales
    const xScale = d3.scaleBand().domain(hours.map(String)).range([0, width]).padding(0.1)

    const yScale = d3.scaleBand().domain(days).range([0, height]).padding(0.1)

    const colorScale = d3.scaleSequential(d3.interpolateYlOrRd).domain([0, 100])

    // Add axes
    g.append("g").attr("transform", `translate(0,${height})`).call(d3.axisBottom(xScale))

    g.append("g").call(d3.axisLeft(yScale))

    // Add heatmap rectangles
    g.selectAll(".heatmap-rect")
      .data(data)
      .enter()
      .append("rect")
      .attr("class", "heatmap-rect")
      .attr("x", (d) => xScale(String(d.hour)) || 0)
      .attr("y", (d) => yScale(days[d.day]) || 0)
      .attr("width", xScale.bandwidth())
      .attr("height", yScale.bandwidth())
      .attr("fill", (d) => colorScale(d.value))
      .attr("stroke", "white")
      .attr("stroke-width", 1)

    // Add title
    g.append("text")
      .attr("x", width / 2)
      .attr("y", -20)
      .attr("text-anchor", "middle")
      .style("font-size", "16px")
      .style("font-weight", "bold")
      .text("Eficiencia por Hora y Día de la Semana")
  }, [plantId])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Heatmap de Eficiencia</CardTitle>
      </CardHeader>
      <CardContent>
        <svg ref={svgRef} className="w-full h-auto" />
      </CardContent>
    </Card>
  )
}

function ScatterPlot({ plantId }: { plantId: string }) {
  const svgRef = useRef<SVGSVGElement>(null)

  // Standalone linear regression function
  const leastSquares = (xSeries: number[], ySeries: number[]) => {
    const reduceSumFunc = (prev: number, cur: number) => prev + cur

    const xBar = (xSeries.reduce(reduceSumFunc) * 1.0) / xSeries.length
    const yBar = (ySeries.reduce(reduceSumFunc) * 1.0) / ySeries.length

    const ssXX = xSeries.map((d) => Math.pow(d - xBar, 2)).reduce(reduceSumFunc)
    const ssXY = xSeries.map((d, i) => (d - xBar) * (ySeries[i] - yBar)).reduce(reduceSumFunc)

    const slope = ssXX !== 0 ? ssXY / ssXX : 0
    const intercept = yBar - xBar * slope

    return (x: number) => x * slope + intercept
  }

  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()

    // Generate sample scatter data (irradiance vs power)
    const data = Array.from({ length: 100 }, () => {
      const irradiance = Math.random() * 1000 + 200
      const power = irradiance * 0.08 + Math.random() * 20 - 10
      return { irradiance, power }
    })

    const margin = { top: 20, right: 50, bottom: 50, left: 50 }
    const width = 600 - margin.left - margin.right
    const height = 400 - margin.top - margin.bottom

    const g = svg
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    // Scales
    const xScale = d3
      .scaleLinear()
      .domain(d3.extent(data, (d) => d.irradiance) as [number, number])
      .range([0, width])

    const yScale = d3
      .scaleLinear()
      .domain(d3.extent(data, (d) => d.power) as [number, number])
      .range([height, 0])

    // Add axes
    g.append("g").attr("transform", `translate(0,${height})`).call(d3.axisBottom(xScale))

    g.append("g").call(d3.axisLeft(yScale))

    // Add axis labels
    g.append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", 0 - margin.left)
      .attr("x", 0 - height / 2)
      .attr("dy", "1em")
      .style("text-anchor", "middle")
      .text("Potencia (MW)")

    g.append("text")
      .attr("transform", `translate(${width / 2}, ${height + margin.bottom})`)
      .style("text-anchor", "middle")
      .text("Irradiancia Solar (W/m²)")

    // Add scatter points
    g.selectAll(".dot")
      .data(data)
      .enter()
      .append("circle")
      .attr("class", "dot")
      .attr("cx", (d) => xScale(d.irradiance))
      .attr("cy", (d) => yScale(d.power))
      .attr("r", 3)
      .attr("fill", "#3b82f6")
      .attr("opacity", 0.6)

    // Add trend line using our leastSquares function
    const regression = leastSquares(
      data.map((d) => d.irradiance),
      data.map((d) => d.power),
    )

    const x1 = d3.min(data, (d) => d.irradiance) || 0
    const x2 = d3.max(data, (d) => d.irradiance) || 0
    const y1 = regression(x1)
    const y2 = regression(x2)

    g.append("line")
      .attr("x1", xScale(x1))
      .attr("y1", yScale(y1))
      .attr("x2", xScale(x2))
      .attr("y2", yScale(y2))
      .attr("stroke", "#ef4444")
      .attr("stroke-width", 2)
  }, [plantId])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Correlación Irradiancia vs Potencia</CardTitle>
      </CardHeader>
      <CardContent>
        <svg ref={svgRef} className="w-full h-auto" />
      </CardContent>
    </Card>
  )
}

function BarChart({ plantId }: { plantId: string }) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()

    // Sample data for plant comparison
    const data = [
      { plant: "Planta A", production: 85 },
      { plant: "Planta B", production: 92 },
      { plant: "Planta C", production: 78 },
      { plant: "Planta D", production: 88 },
      { plant: "Planta E", production: 95 },
    ]

    const margin = { top: 20, right: 30, bottom: 40, left: 50 }
    const width = 600 - margin.left - margin.right
    const height = 300 - margin.top - margin.bottom

    const g = svg
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    // Scales
    const xScale = d3
      .scaleBand()
      .domain(data.map((d) => d.plant))
      .range([0, width])
      .padding(0.1)

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.production) || 0])
      .range([height, 0])

    // Add axes
    g.append("g").attr("transform", `translate(0,${height})`).call(d3.axisBottom(xScale))

    g.append("g").call(d3.axisLeft(yScale))

    // Add bars
    g.selectAll(".bar")
      .data(data)
      .enter()
      .append("rect")
      .attr("class", "bar")
      .attr("x", (d) => xScale(d.plant) || 0)
      .attr("width", xScale.bandwidth())
      .attr("y", (d) => yScale(d.production))
      .attr("height", (d) => height - yScale(d.production))
      .attr("fill", "#3b82f6")

    // Add value labels
    g.selectAll(".label")
      .data(data)
      .enter()
      .append("text")
      .attr("class", "label")
      .attr("x", (d) => (xScale(d.plant) || 0) + xScale.bandwidth() / 2)
      .attr("y", (d) => yScale(d.production) - 5)
      .attr("text-anchor", "middle")
      .style("font-size", "12px")
      .text((d) => `${d.production} MW`)
  }, [plantId])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Comparación de Producción entre Plantas</CardTitle>
      </CardHeader>
      <CardContent>
        <svg ref={svgRef} className="w-full h-auto" />
      </CardContent>
    </Card>
  )
}

function GaugeCharts({ plantId }: { plantId: string }) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()

    const metrics = [
      { label: "Potencia", value: 75, max: 100, color: "#3b82f6" },
      { label: "Eficiencia", value: 88, max: 100, color: "#10b981" },
      { label: "Temperatura", value: 45, max: 60, color: "#ef4444" },
    ]

    const gaugeWidth = 200
    const gaugeHeight = 150
    const radius = 80

    metrics.forEach((metric, index) => {
      const g = svg.append("g").attr("transform", `translate(${index * 250 + 120}, 100)`)

      // Background arc
      const backgroundArc = d3
        .arc()
        .innerRadius(radius - 20)
        .outerRadius(radius)
        .startAngle(-Math.PI / 2)
        .endAngle(Math.PI / 2)

      g.append("path")
        .attr("d", backgroundArc as any)
        .attr("fill", "#e5e7eb")

      // Value arc
      const valueArc = d3
        .arc()
        .innerRadius(radius - 20)
        .outerRadius(radius)
        .startAngle(-Math.PI / 2)
        .endAngle(-Math.PI / 2 + (metric.value / metric.max) * Math.PI)

      g.append("path")
        .attr("d", valueArc as any)
        .attr("fill", metric.color)

      // Center text
      g.append("text")
        .attr("text-anchor", "middle")
        .attr("dy", "0.35em")
        .style("font-size", "24px")
        .style("font-weight", "bold")
        .text(`${metric.value}`)

      g.append("text").attr("text-anchor", "middle").attr("dy", "1.5em").style("font-size", "12px").text(metric.label)
    })
  }, [plantId])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Medidores de Métricas Instantáneas</CardTitle>
      </CardHeader>
      <CardContent>
        <svg ref={svgRef} width="750" height="200" className="w-full h-auto" />
      </CardContent>
    </Card>
  )
}

function TreemapChart({ plantId }: { plantId: string }) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()

    // Sample hierarchical data for energy contribution
    const data = {
      name: "Planta Solar",
      children: [
        {
          name: "Sección A",
          children: [
            { name: "Panel A1", value: 25 },
            { name: "Panel A2", value: 30 },
            { name: "Panel A3", value: 20 },
          ],
        },
        {
          name: "Sección B",
          children: [
            { name: "Panel B1", value: 35 },
            { name: "Panel B2", value: 28 },
            { name: "Panel B3", value: 22 },
          ],
        },
        {
          name: "Sección C",
          children: [
            { name: "Panel C1", value: 40 },
            { name: "Panel C2", value: 32 },
            { name: "Panel C3", value: 18 },
          ],
        },
      ],
    }

    const width = 600
    const height = 400

    svg.attr("width", width).attr("height", height)

    const root = d3
      .hierarchy(data)
      .sum((d) => d.value || 0)
      .sort((a, b) => (b.value || 0) - (a.value || 0))

    const treemap = d3.treemap().size([width, height]).padding(2)

    treemap(root)

    const colorScale = d3.scaleOrdinal(d3.schemeCategory10)

    const leaf = svg
      .selectAll("g")
      .data(root.leaves())
      .enter()
      .append("g")
      .attr("transform", (d) => `translate(${d.x0},${d.y0})`)

    leaf
      .append("rect")
      .attr("width", (d) => d.x1 - d.x0)
      .attr("height", (d) => d.y1 - d.y0)
      .attr("fill", (d) => colorScale(d.parent?.data.name || ""))
      .attr("stroke", "white")
      .attr("stroke-width", 2)

    leaf
      .append("text")
      .attr("x", 4)
      .attr("y", 14)
      .style("font-size", "10px")
      .style("font-weight", "bold")
      .text((d) => d.data.name)

    leaf
      .append("text")
      .attr("x", 4)
      .attr("y", 28)
      .style("font-size", "9px")
      .text((d) => `${d.data.value} MW`)
  }, [plantId])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Contribución Energética por Sección</CardTitle>
      </CardHeader>
      <CardContent>
        <svg ref={svgRef} className="w-full h-auto" />
      </CardContent>
    </Card>
  )
}
