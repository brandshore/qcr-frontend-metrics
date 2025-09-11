'use client'

import React, { useState } from 'react'
import { MessageSquare, RefreshCw, Send, Loader2 } from 'lucide-react'
import { Streamdown } from 'streamdown'
import { StickToBottom } from 'use-stick-to-bottom'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useChat } from '@ai-sdk/react'

interface FloatingActionsProps {
  readonly className?: string
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ className }) => {
  const [queryDialogOpen, setQueryDialogOpen] = useState(false)
  const [reanalyzeDialogOpen, setReanalyzeDialogOpen] = useState(false)
  const [reanalyzeOption, setReanalyzeOption] = useState<'all' | 'unanalyzed'>('unanalyzed')
  const [chatInput, setChatInput] = useState('')
  
  const queryClient = useQueryClient()
  
  const chat = useChat()
  const messages = chat.messages
  const sendMessage = chat.sendMessage
  
  
  const reanalyzeMutation = useMutation({
    mutationFn: async (option: 'all' | 'unanalyzed') => {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'
      const endpoint = option === 'unanalyzed' 
        ? `${baseUrl}/api/analyze-unanalyzed`
        : `${baseUrl}/api/reanalyze`
      
      const body = option === 'all' ? { mode: 'all' } : {}
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })
      if (!response.ok) throw new Error('Failed to reanalyze papers')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['metrics'] })
      queryClient.invalidateQueries({ queryKey: ['analytics'] })
      queryClient.invalidateQueries({ queryKey: ['papers'] })
      setReanalyzeDialogOpen(false)
    }
  })
  
  const handleReanalyze = () => {
    reanalyzeMutation.mutate(reanalyzeOption)
  }
  
  return (
    <>
      <div className={cn("fixed bottom-6 right-6 flex flex-col gap-3 z-40", className)}>
        <button
          onClick={() => setQueryDialogOpen(true)}
          className="h-14 w-14 bg-[#FF6B6B] hover:bg-[#FF5555] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center cursor-pointer hover:scale-110"
          aria-label="Query research data"
        >
          <MessageSquare className="h-6 w-6" />
        </button>
        
        <button
          onClick={() => setReanalyzeDialogOpen(true)}
          className="h-14 w-14 bg-[#4ECDC4] hover:bg-[#3EBDB4] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center cursor-pointer hover:scale-110"
          aria-label="Reanalyze papers"
        >
          <RefreshCw className="h-6 w-6" />
        </button>
      </div>
      
      <Dialog open={queryDialogOpen} onOpenChange={setQueryDialogOpen}>
        <DialogContent className="max-w-4xl h-[80vh] flex flex-col sm:max-w-4xl">
          <DialogHeader className="flex-shrink-0">
            <DialogTitle className="text-xl font-semibold text-[#52445C]">
              Query Research Data - AI Chat
            </DialogTitle>
          </DialogHeader>
          
          {messages.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MessageSquare className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                <p>Ask questions about quantum computing research trends</p>
                <p className="text-xs mt-2 text-gray-400">Powered by Vercel AI SDK</p>
              </div>
            </div>
          ) : (
            <ScrollArea className="flex-1 relative min-h-0">
              <StickToBottom className="h-full" resize="smooth" initial="smooth">
                <StickToBottom.Content className="space-y-4 py-4 px-2">
                  <div className="space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "p-4 rounded-lg",
                      message.role === 'user'
                        ? "bg-[#FF6B6B]/10 ml-8"
                        : "bg-gray-50 mr-8"
                    )}
                  >
                    <div className="text-xs text-gray-500 mb-1">
                      {message.role === 'user' ? 'You' : 'AI Assistant'}
                    </div>
                    <div className="text-sm text-gray-800">
                      {message.role === 'assistant' ? (
                        <Streamdown>
                          {message.parts.map((part) => part.type === 'text' ? part.text : '').join('')}
                        </Streamdown>
                      ) : (
                        <div className="whitespace-pre-wrap">
                          {message.parts.map((part) => part.type === 'text' ? part.text : '').join('')}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {chat.status === 'streaming' && (
                  <div className="bg-gray-50 p-4 rounded-lg mr-8">
                    <div className="text-xs text-gray-500 mb-1">AI Assistant</div>
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-gray-400 animate-pulse"></span>
                      <span className="w-2 h-2 rounded-full bg-gray-400 animate-pulse" style={{ animationDelay: '200ms' }}></span>
                      <span className="w-2 h-2 rounded-full bg-gray-400 animate-pulse" style={{ animationDelay: '400ms' }}></span>
                    </div>
                  </div>
                  )}
                </div>
              </StickToBottom.Content>
            </StickToBottom>
          </ScrollArea>
          )}
          
          <form onSubmit={(e) => {
            e.preventDefault()
            if (!chatInput.trim() || chat.status === 'streaming') return
            sendMessage({ text: chatInput })
            setChatInput('')
          }} className="flex-shrink-0 border-t pt-4">
            <div className="flex gap-2">
              <Textarea
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about research trends, frameworks, or metrics..."
                className="flex-1 min-h-[80px] resize-none"
                disabled={chat.status === 'streaming'}
              />
              <Button
                type="submit"
                disabled={!chatInput.trim() || chat.status === 'streaming'}
                className="bg-[#FF6B6B] hover:bg-[#FF5555] text-white"
              >
                {chat.status === 'streaming' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      
      <Dialog open={reanalyzeDialogOpen} onOpenChange={setReanalyzeDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-[#52445C]">
              Reanalyze Papers
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="space-y-4">
              <Label className="text-sm font-medium text-gray-700">
                Select papers to reanalyze:
              </Label>
              
              <RadioGroup value={reanalyzeOption} onValueChange={(value: 'all' | 'unanalyzed') => setReanalyzeOption(value)}>
                <div className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-gray-50 transition-colors cursor-pointer">
                  <RadioGroupItem value="unanalyzed" id="unanalyzed" />
                  <Label htmlFor="unanalyzed" className="flex-1 cursor-pointer">
                    <div className="font-medium">Unanalyzed Papers Only</div>
                    <div className="text-xs text-gray-500">Process papers that haven&apos;t been analyzed yet</div>
                  </Label>
                </div>
                
                <div className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-gray-50 transition-colors cursor-pointer">
                  <RadioGroupItem value="all" id="all" />
                  <Label htmlFor="all" className="flex-1 cursor-pointer">
                    <div className="font-medium">All Papers</div>
                    <div className="text-xs text-gray-500">Reanalyze entire paper collection</div>
                  </Label>
                </div>
              </RadioGroup>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <div className="text-sm text-yellow-800">
                <strong>Note:</strong> This process may take several minutes depending on the number of papers.
              </div>
            </div>
            
            <div className="flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={() => setReanalyzeDialogOpen(false)}
                disabled={reanalyzeMutation.isPending}
              >
                Cancel
              </Button>
              <Button
                onClick={handleReanalyze}
                disabled={reanalyzeMutation.isPending}
                className="bg-[#4ECDC4] hover:bg-[#3EBDB4] text-white"
              >
                {reanalyzeMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reanalysis
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}