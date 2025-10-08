import React, { useState, useEffect, useRef } from 'react';
import { Mail, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from '@/hooks/use-toast';
import { trackEvent } from '@/utils/analytics';

interface NewsletterFormData {
  email: string;
  name?: string;
  preferences: {
    nutrition: boolean;
    training: boolean;
    supplements: boolean;
    mentalHealth: boolean;
  };
  frequency: 'daily' | 'weekly' | 'biweekly';
}

interface NewsletterSystemProps {
  variant?: 'inline' | 'popup' | 'sidebar';
  showPreferences?: boolean;
  className?: string;
}

// Hook para gerenciar newsletter
const useNewsletter = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribers, setSubscribers] = useState(0);

  useEffect(() => {
    // Simular contagem de subscribers (integrar com backend real)
    setSubscribers(Math.floor(Math.random() * 5000) + 2500);
  }, []);

  const subscribeUser = async (formData: NewsletterFormData) => {
    setIsSubmitting(true);
    
    try {
      // Simular chamada para API (integrar com MailChimp/ConvertKit)
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Salvar no localStorage temporariamente
      const existingSubscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
      const newSubscriber = {
        ...formData,
        id: Date.now(),
        subscribedAt: new Date().toISOString(),
        status: 'active'
      };
      
      existingSubscribers.push(newSubscriber);
      localStorage.setItem('newsletter_subscribers', JSON.stringify(existingSubscribers));
      
      // Tracking
      trackEvent('newsletter_signup', 'engagement', formData.email);
      
      toast({
        title: "Inscrição realizada com sucesso! 🎉",
        description: "Você receberá nossos melhores conteúdos sobre fitness baseado em ciência.",
        duration: 5000
      });
      
      setSubscribers(prev => prev + 1);
      return { success: true };
      
    } catch (error) {
      console.error('Erro ao inscrever:', error);
      toast({
        title: "Erro na inscrição",
        description: "Tente novamente em alguns minutos.",
        variant: "destructive"
      });
      return { success: false };
    } finally {
      setIsSubmitting(false);
    }
  };

  return { subscribeUser, isSubmitting, subscribers };
};

// Componente principal do sistema de newsletter
export const NewsletterSystem: React.FC<NewsletterSystemProps> = ({
  variant = 'inline',
  showPreferences = true,
  className = ''
}) => {
  const { subscribeUser, isSubmitting, subscribers } = useNewsletter();
  const [formData, setFormData] = useState<NewsletterFormData>({
    email: '',
    name: '',
    preferences: {
      nutrition: true,
      training: true,
      supplements: false,
      mentalHealth: false
    },
    frequency: 'weekly'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email) {
      toast({
        title: "Email obrigatório",
        description: "Por favor, insira seu email para continuar.",
        variant: "destructive"
      });
      return;
    }
    
    const result = await subscribeUser(formData);
    
    if (result.success) {
      setFormData({
        email: '',
        name: '',
        preferences: {
          nutrition: true,
          training: true,
          supplements: false,
          mentalHealth: false
        },
        frequency: 'weekly'
      });
    }
  };

  const handlePreferenceChange = (preference: keyof NewsletterFormData['preferences']) => {
    setFormData(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [preference]: !prev.preferences[preference]
      }
    }));
  };

  const baseClasses = `bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 rounded-lg border border-border/50 ${className}`;
  
  if (variant === 'popup') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className={`${baseClasses} p-6 max-w-md w-full max-h-[90vh] overflow-y-auto`}>
          <NewsletterForm 
            formData={formData}
            setFormData={setFormData}
            handleSubmit={handleSubmit}
            handlePreferenceChange={handlePreferenceChange}
            isSubmitting={isSubmitting}
            subscribers={subscribers}
            showPreferences={showPreferences}
          />
        </div>
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div className={`${baseClasses} p-4 sticky top-4`}>
        <NewsletterForm 
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          handlePreferenceChange={handlePreferenceChange}
          isSubmitting={isSubmitting}
          subscribers={subscribers}
          showPreferences={false}
          compact
        />
      </div>
    );
  }

  return (
    <div className={`${baseClasses} p-6`}>
      <NewsletterForm 
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        handlePreferenceChange={handlePreferenceChange}
        isSubmitting={isSubmitting}
        subscribers={subscribers}
        showPreferences={showPreferences}
      />
    </div>
  );
};

// Componente do formulário
interface NewsletterFormProps {
  formData: NewsletterFormData;
  setFormData: React.Dispatch<React.SetStateAction<NewsletterFormData>>;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  handlePreferenceChange: (preference: keyof NewsletterFormData['preferences']) => void;
  isSubmitting: boolean;
  subscribers: number;
  showPreferences: boolean;
  compact?: boolean;
}

const NewsletterForm: React.FC<NewsletterFormProps> = ({
  formData,
  setFormData,
  handleSubmit,
  handlePreferenceChange,
  isSubmitting,
  subscribers,
  showPreferences,
  compact = false
}) => {
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="text-center mb-4">
        <div className="flex items-center justify-center mb-2">
          <Mail className="h-8 w-8 text-primary mr-2" />
          <h3 className={`font-bold text-foreground ${compact ? 'text-lg' : 'text-xl'}`}>
            Newsletter PuroFit
          </h3>
        </div>
        <p className={`text-muted-foreground ${compact ? 'text-sm' : 'text-base'}`}>
          {compact 
            ? 'Receba conteúdo científico sobre fitness' 
            : 'Receba os melhores conteúdos sobre fitness baseado em ciência'
          }
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          {subscribers.toLocaleString()} pessoas já se inscreveram
        </p>
      </div>

      <div className="space-y-3">
        <div>
          <Label htmlFor="email" className="text-sm font-medium">
            Email *
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="seu@email.com"
            value={formData.email}
            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            required
            className="transition-all duration-200 focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {!compact && (
          <div>
            <Label htmlFor="name" className="text-sm font-medium">
              Nome (opcional)
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="Seu nome"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="transition-all duration-200 focus:ring-2 focus:ring-primary/50"
            />
          </div>
        )}

        {showPreferences && !compact && (
          <>
            <div>
              <Label className="text-sm font-medium mb-3 block">
                Seus interesses:
              </Label>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries({
                  nutrition: 'Nutrição',
                  training: 'Treino',
                  supplements: 'Suplementos',
                  mentalHealth: 'Saúde Mental'
                }).map(([key, label]) => (
                  <div key={key} className="flex items-center space-x-2">
                    <Checkbox
                      id={key}
                      checked={formData.preferences[key as keyof NewsletterFormData['preferences']]}
                      onCheckedChange={() => handlePreferenceChange(key as keyof NewsletterFormData['preferences'])}
                    />
                    <Label htmlFor={key} className="text-sm">
                      {label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">
                Frequência:
              </Label>
              <select
                value={formData.frequency}
                onChange={(e) => setFormData(prev => ({ 
                  ...prev, 
                  frequency: e.target.value as NewsletterFormData['frequency']
                }))}
                className="w-full p-2 rounded-md border border-input bg-background text-sm"
              >
                <option value="weekly">Semanal</option>
                <option value="biweekly">Quinzenal</option>
                <option value="daily">Diário</option>
              </select>
            </div>
          </>
        )}
      </div>

      <Button 
        type="submit" 
        disabled={isSubmitting}
        className={`w-full font-semibold transition-all duration-200 ${
          compact ? 'h-9 text-sm' : 'h-11'
        }`}
      >
        {isSubmitting ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
            Inscrevendo...
          </>
        ) : (
          <>
            <MessageSquare className="h-4 w-4 mr-2" />
            Inscrever-se Grátis
          </>
        )}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        Sem spam. Cancele quando quiser. 
        <br />
        Respeitamos sua privacidade.
      </p>
    </form>
  );
};

// Componente para exibir métricas da newsletter
export const NewsletterMetrics: React.FC = () => {
  const [metrics, setMetrics] = useState({
    totalSubscribers: 0,
    openRate: 0,
    clickRate: 0,
    recentSignups: 0
  });

  useEffect(() => {
    // Simular métricas (integrar com analytics reais)
    setMetrics({
      totalSubscribers: Math.floor(Math.random() * 5000) + 2500,
      openRate: Math.floor(Math.random() * 30) + 45, // 45-75%
      clickRate: Math.floor(Math.random() * 15) + 8,  // 8-23%
      recentSignups: Math.floor(Math.random() * 50) + 20
    });
  }, []);

  return (
    <div className="bg-card rounded-lg border p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <Mail className="h-5 w-5 mr-2 text-primary" />
        Métricas da Newsletter
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-3 bg-primary/5 rounded-lg">
          <div className="text-2xl font-bold text-primary">
            {metrics.totalSubscribers.toLocaleString()}
          </div>
          <div className="text-sm text-muted-foreground">
            Total de Inscritos
          </div>
        </div>
        
        <div className="text-center p-3 bg-green-500/5 rounded-lg">
          <div className="text-2xl font-bold text-green-600">
            {metrics.openRate}%
          </div>
          <div className="text-sm text-muted-foreground">
            Taxa de Abertura
          </div>
        </div>
        
        <div className="text-center p-3 bg-blue-500/5 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">
            {metrics.clickRate}%
          </div>
          <div className="text-sm text-muted-foreground">
            Taxa de Clique
          </div>
        </div>
        
        <div className="text-center p-3 bg-orange-500/5 rounded-lg">
          <div className="text-2xl font-bold text-orange-600">
            +{metrics.recentSignups}
          </div>
          <div className="text-sm text-muted-foreground">
            Últimos 7 dias
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterSystem;