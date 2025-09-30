import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { X, Plus } from 'lucide-react';
import { showToast } from './SimpleToaster';

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (projectData: any) => void;
}

export function CreateProjectModal({ isOpen, onClose, onSubmit }: CreateProjectModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    targetAudience: '',
    budget: '',
    leadsTarget: '',
    keywords: [] as string[],
    category: ''
  });
  
  const [keywordInput, setKeywordInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim()) {
      showToast('Введите название проекта', 'error');
      return;
    }
    
    if (!formData.budget || parseInt(formData.budget) < 5000) {
      showToast('Минимальный бюджет 5000₽', 'error');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await onSubmit(formData);
      showToast(`Проект "${formData.name}" создан успешно!`, 'success');
      onClose();
      // Reset form
      setFormData({
        name: '',
        description: '',
        targetAudience: '',
        budget: '',
        leadsTarget: '',
        keywords: [],
        category: ''
      });
    } catch (error) {
      console.error('Error creating project:', error);
      showToast('Ошибка при создании проекта', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const addKeyword = () => {
    if (keywordInput.trim() && !formData.keywords.includes(keywordInput.trim())) {
      setFormData(prev => ({
        ...prev,
        keywords: [...prev.keywords, keywordInput.trim()]
      }));
      setKeywordInput('');
    }
  };

  const removeKeyword = (keyword: string) => {
    setFormData(prev => ({
      ...prev,
      keywords: prev.keywords.filter(k => k !== keyword)
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Создать новый проект</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Название проекта</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Название вашего проекта"
              required
            />
          </div>

          <div>
            <Label htmlFor="category">Категория</Label>
            <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Выберите категорию" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="b2b">B2B лиды</SelectItem>
                <SelectItem value="retail">Ритейл</SelectItem>
                <SelectItem value="tech">IT/Технологии</SelectItem>
                <SelectItem value="healthcare">Медицина</SelectItem>
                <SelectItem value="finance">Финансы</SelectItem>
                <SelectItem value="education">Образование</SelectItem>
                <SelectItem value="other">Другое</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="description">Описание</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Опишите цели проекта"
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="targetAudience">Цел��вая аудитория</Label>
            <Input
              id="targetAudience"
              value={formData.targetAudience}
              onChange={(e) => setFormData(prev => ({ ...prev, targetAudience: e.target.value }))}
              placeholder="Кто ваши потенциальные клиенты?"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="budget">Бюджет (₽)</Label>
              <Input
                id="budget"
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                placeholder="50000"
                min="5000"
              />
            </div>
            <div>
              <Label htmlFor="leadsTarget">Цель лидов</Label>
              <Input
                id="leadsTarget"
                type="number"
                value={formData.leadsTarget}
                onChange={(e) => setFormData(prev => ({ ...prev, leadsTarget: e.target.value }))}
                placeholder="500"
                min="10"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="keywords">Ключевые слова</Label>
            <div className="flex gap-2 mb-2">
              <Input
                value={keywordInput}
                onChange={(e) => setKeywordInput(e.target.value)}
                placeholder="Добавить ключевое слово"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
              />
              <Button type="button" onClick={addKeyword} variant="outline" size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.keywords.map((keyword) => (
                <Badge key={keyword} variant="secondary" className="gap-1">
                  {keyword}
                  <button
                    type="button"
                    onClick={() => removeKeyword(keyword)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Отмена
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || !formData.name.trim()}
              className="flex-1 bg-[#ff6b35] hover:bg-[#ff5722] text-white"
            >
              {isSubmitting ? 'Создание...' : 'Создать проект'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}